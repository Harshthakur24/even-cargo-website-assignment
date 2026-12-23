import { z } from "zod";
import { enquirySchema } from "@/lib/enquiry-schema";
import { getDatabase } from "@/server/db";
import { listEnquiries, submitEnquiry } from "@/server/enquiries";
import { clientAddress, fieldErrors, hasAdminToken, problem } from "@/server/http";

const MAX_BODY_BYTES = 16 * 1024;
const idempotencyKeySchema = z.string().regex(/^[\w-]{8,128}$/);

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return problem(415, { detail: "Send the enquiry as application/json." });
  }

  const idempotencyKey = request.headers.get("idempotency-key") ?? undefined;
  if (idempotencyKey && !idempotencyKeySchema.safeParse(idempotencyKey).success) {
    return problem(400, {
      detail:
        "Idempotency-Key must be 8 to 128 letters, digits, hyphens or underscores.",
    });
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
    return problem(413, { detail: "Enquiries are limited to 16 KB." });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return problem(400, { detail: "The request body isn't valid JSON." });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return problem(422, {
      detail: "Some fields need another look.",
      errors: fieldErrors(parsed.error),
    });
  }

  try {
    const result = await submitEnquiry(await getDatabase(), parsed.data, {
      sender: clientAddress(request.headers),
      idempotencyKey,
    });

    switch (result.status) {
      case "rate-limited":
        return problem(429, {
          detail: "You've sent several enquiries in a short time. Try again later.",
          headers: { "Retry-After": String(result.retryAfterSeconds) },
        });
      case "key-reused":
        return problem(422, {
          detail: "This Idempotency-Key was already used for a different enquiry.",
        });
      default:
        return Response.json(
          { data: { reference: result.reference, receivedAt: result.receivedAt } },
          {
            status: result.status === "created" ? 201 : 200,
            headers: { "Cache-Control": "no-store" },
          },
        );
    }
  } catch (error) {
    return databaseProblem(error);
  }
}

const listQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z
    .base64url()
    .transform((value) => Number(Buffer.from(value, "base64url").toString()))
    .pipe(z.number().int().positive())
    .optional(),
});

export async function GET(request: Request) {
  if (!hasAdminToken(request)) {
    return problem(401, {
      detail: "Reading enquiries needs a bearer token.",
      headers: { "WWW-Authenticate": 'Bearer realm="enquiries"' },
    });
  }

  const query = listQuerySchema.safeParse(
    Object.fromEntries(new URL(request.url).searchParams),
  );
  if (!query.success) {
    return problem(422, {
      detail: "Some query parameters aren't valid.",
      errors: fieldErrors(query.error),
    });
  }

  try {
    const { items, next } = await listEnquiries(await getDatabase(), {
      limit: query.data.limit,
      before: query.data.cursor,
    });
    const nextCursor = next && Buffer.from(String(next)).toString("base64url");
    return Response.json(
      { data: items, meta: { nextCursor } },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return databaseProblem(error);
  }
}

function databaseProblem(error: unknown) {
  console.error("Enquiries database failed", error);
  return problem(503, {
    detail: "Enquiries are unavailable right now. Please try again shortly.",
    headers: { "Retry-After": "60" },
  });
}
