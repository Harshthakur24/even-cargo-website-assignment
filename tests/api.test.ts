import { existsSync } from "node:fs";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { GET as getCities } from "@/app/api/v1/cities/route";
import {
  GET as listEnquiries,
  POST as postEnquiry,
} from "@/app/api/v1/enquiries/route";
import { GET as getStories } from "@/app/api/v1/stories/route";
import { GET as getStory } from "@/app/api/v1/stories/[slug]/route";
import { openApiDocument } from "@/server/openapi";
import { temporaryDatabaseUrl } from "./helpers/database";

const base = "http://localhost/api/v1";
const token = "test-only-token";

const enquiry = {
  intent: "general",
  name: "Test Sender",
  email: "sender@example.com",
  message: "Could you tell me more about your training?",
};

beforeAll(() => {
  vi.stubEnv("DATABASE_URL", temporaryDatabaseUrl());
  vi.stubEnv("ENQUIRIES_READ_TOKEN", token);
});

let address = 0;

function post(body: unknown, headers: Record<string, string> = {}) {
  return postEnquiry(
    new Request(`${base}/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": `192.0.2.${++address}`,
        ...headers,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

function read(query = "", authorization = `Bearer ${token}`) {
  return listEnquiries(
    new Request(`${base}/enquiries${query}`, { headers: { authorization } }),
  );
}

async function expectProblem(response: Response, status: number) {
  expect(response.status).toBe(status);
  expect(response.headers.get("content-type")).toBe("application/problem+json");
  const body = await response.json();
  expect(body).toMatchObject({ status, title: expect.any(String) });
  return body;
}

describe("content", () => {
  it("says how many cities are named and how many there are", async () => {
    const body = await getCities().json();
    expect(body.meta).toEqual({ listed: body.data.length, total: 18 });
  });

  it("filters stories by city", async () => {
    const body = await getStories(new Request(`${base}/stories?city=delhi`)).json();
    expect(body.data.map((s: { name: string }) => s.name)).toEqual([
      "Sita",
      "Shakuntala",
      "Maya",
      "Sunita",
    ]);
  });

  it("explains an unknown city or story", async () => {
    const filtered = getStories(new Request(`${base}/stories?city=atlantis`));
    const body = await expectProblem(filtered, 422);
    expect(body.errors[0].field).toBe("city");

    const params = Promise.resolve({ slug: "nobody" });
    await expectProblem(await getStory(new Request(base), { params }), 404);
  });
});

describe("POST /enquiries", () => {
  it("answers 201, then 200 for a retry", async () => {
    const headers = { "Idempotency-Key": "api-retry-0001" };
    const first = await post(enquiry, headers);
    const second = await post(enquiry, headers);

    expect([first.status, second.status]).toEqual([201, 200]);
    expect(await second.json()).toEqual(await first.json());
  });

  it("lists every invalid field", async () => {
    const response = await post({ intent: "partner", email: "nope", admin: true });
    const { errors } = await expectProblem(response, 422);
    const fields = errors.map((e: { field: string }) => e.field);
    expect(fields).toEqual(
      expect.arrayContaining(["name", "email", "message", "admin"]),
    );
  });

  it("rejects bodies it can't read", async () => {
    await expectProblem(await post("{oops"), 400);
    await expectProblem(await post(enquiry, { "Content-Type": "text/plain" }), 415);
    await expectProblem(await post(enquiry, { "Idempotency-Key": "short" }), 400);
    await expectProblem(await post({ ...enquiry, message: "x".repeat(20_000) }), 413);
  });

  it("tells a rate-limited sender when to come back", async () => {
    const headers = { "X-Forwarded-For": "198.51.100.50" };
    for (let i = 0; i < 5; i++) expect((await post(enquiry, headers)).status).toBe(201);

    const limited = await post(enquiry, headers);
    await expectProblem(limited, 429);
    expect(Number(limited.headers.get("retry-after"))).toBeGreaterThan(0);
  });
});

describe("GET /enquiries", () => {
  it("is closed without the right token", async () => {
    await expectProblem(await read("", ""), 401);
    await expectProblem(await read("", "Bearer wrong"), 401);

    vi.stubEnv("ENQUIRIES_READ_TOKEN", "");
    await expectProblem(await read("", "Bearer "), 401);
    vi.stubEnv("ENQUIRIES_READ_TOKEN", token);
  });

  it("pages through everything once, newest first", async () => {
    const seen: string[] = [];
    let cursor: string | null = "";
    while (cursor !== null) {
      const response: Response = await read(`?limit=2${cursor && `&cursor=${cursor}`}`);
      const { data, meta } = await response.json();
      seen.push(...data.map((e: { reference: string }) => e.reference));
      cursor = meta.nextCursor;
    }

    const all = await (await read("?limit=100")).json();
    expect(seen).toEqual(all.data.map((e: { reference: string }) => e.reference));
    expect(new Set(seen).size).toBe(seen.length);
  });

  it("rejects a bad limit or cursor", async () => {
    await expectProblem(await read("?limit=0"), 422);
    await expectProblem(await read("?cursor=bm9wZQ"), 422);
  });
});

describe("OpenAPI document", () => {
  it("describes routes that exist", () => {
    for (const path of Object.keys(openApiDocument.paths)) {
      const folder = path.replace(/\{(\w+)\}/g, "[$1]");
      expect(existsSync(`src/app/api/v1${folder}/route.ts`), path).toBe(true);
    }
  });

  it("only points at schemas it defines", () => {
    const refs = JSON.stringify(openApiDocument).matchAll(
      /#\/components\/schemas\/(\w+)/g,
    );
    for (const [, name] of refs) {
      expect(openApiDocument.components.schemas).toHaveProperty(name);
    }
  });
});
