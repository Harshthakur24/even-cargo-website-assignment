import { beforeEach, describe, expect, it } from "vitest";
import { type EnquiryInput, enquirySchema } from "@/lib/enquiry-schema";
import { type Database, openDatabase } from "@/server/db";
import { listEnquiries, RATE_LIMIT, submitEnquiry } from "@/server/enquiries";
import { enquiries } from "@/server/schema";
import { temporaryDatabaseUrl } from "./helpers/database";

const enquiry: EnquiryInput = {
  intent: "partner",
  name: "Test Sender",
  email: "sender@example.com",
  organisation: "Example Logistics",
  message: "We would like to hire delivery associates in Pune.",
};

const sender = "203.0.113.7";
const noon = new Date("2026-06-01T12:00:00Z");
const after = (ms: number) => new Date(noon.getTime() + ms);

let db: Database;

beforeEach(async () => {
  db = await openDatabase(temporaryDatabaseUrl());
});

describe("submitEnquiry", () => {
  it("stores the enquiry and returns a reference", async () => {
    const result = await submitEnquiry(db, enquiry, { sender, now: noon });

    expect(result).toMatchObject({ status: "created", receivedAt: noon });
    expect(result).toHaveProperty(
      "reference",
      expect.stringMatching(/^EC-[2-9B-Z]{8}$/),
    );
    expect((await listEnquiries(db, { limit: 10 })).items).toHaveLength(1);
  });

  it("never stores the sender's address", async () => {
    await submitEnquiry(db, enquiry, { sender });
    const [row] = await db.select().from(enquiries);
    expect(JSON.stringify(row)).not.toContain(sender);
  });

  it("stores a retried request once", async () => {
    const options = { sender, idempotencyKey: "retry-0001" };
    const first = await submitEnquiry(db, enquiry, options);
    const second = await submitEnquiry(db, enquiry, options);

    expect(second).toEqual({ ...first, status: "replayed" });
    expect((await listEnquiries(db, { limit: 10 })).items).toHaveLength(1);
  });

  it("stores simultaneous requests with one key once", async () => {
    const options = { sender, idempotencyKey: "race-0001" };
    const results = await Promise.all(
      Array.from({ length: 4 }, () => submitEnquiry(db, enquiry, options)),
    );

    expect(results.filter((r) => r.status === "created")).toHaveLength(1);
    expect(results.filter((r) => r.status === "replayed")).toHaveLength(3);
  });

  it("refuses a key that was used for something else", async () => {
    const options = { sender, idempotencyKey: "reuse-0001" };
    await submitEnquiry(db, enquiry, options);
    const changed = { ...enquiry, message: "A completely different message." };

    expect(await submitEnquiry(db, changed, options)).toEqual({ status: "key-reused" });
  });

  it("limits each sender, then lets them back in", async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) {
      await submitEnquiry(db, enquiry, { sender, now: after(i * 1000) });
    }

    expect(await submitEnquiry(db, enquiry, { sender, now: after(60_000) })).toEqual({
      status: "rate-limited",
      retryAfterSeconds: RATE_LIMIT.windowMs / 1000 - 60,
    });
    expect(
      await submitEnquiry(db, enquiry, { sender: "198.51.100.2", now: after(60_000) }),
    ).toMatchObject({ status: "created" });
    expect(
      await submitEnquiry(db, enquiry, { sender, now: after(RATE_LIMIT.windowMs + 1) }),
    ).toMatchObject({ status: "created" });
  });
});

describe("enquirySchema", () => {
  it("needs an organisation only from partners", () => {
    const without = { ...enquiry, organisation: "  " };
    expect(enquirySchema.safeParse(without).success).toBe(false);
    expect(enquirySchema.safeParse({ ...without, intent: "general" }).success).toBe(
      true,
    );
  });

  it("tidies what people type", () => {
    const parsed = enquirySchema.parse({
      ...enquiry,
      name: "  Test Sender ",
      email: " Sender@Example.com ",
    });
    expect(parsed).toMatchObject({ name: "Test Sender", email: "sender@example.com" });
  });
});
