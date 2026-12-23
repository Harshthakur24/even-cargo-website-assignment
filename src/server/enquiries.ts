import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";
import { and, count, desc, eq, gte, lt, min } from "drizzle-orm";
import type { EnquiryInput } from "@/lib/enquiry-schema";
import type { Database } from "./db";
import { enquiries } from "./schema";

export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

export type SubmitResult =
  | { status: "created" | "replayed"; reference: string; receivedAt: Date }
  | { status: "rate-limited"; retryAfterSeconds: number }
  | { status: "key-reused" };

type SubmitOptions = {
  sender: string;
  idempotencyKey?: string;
  now?: Date;
};

export async function submitEnquiry(
  db: Database,
  input: EnquiryInput,
  { sender, idempotencyKey, now = new Date() }: SubmitOptions,
): Promise<SubmitResult> {
  const payloadHash = hashPayload(input);

  if (idempotencyKey) {
    const earlier = await findByKey(db, idempotencyKey);
    if (earlier) return replay(earlier, payloadHash);
  }

  const senderHash = hashSender(sender);
  const windowStart = new Date(now.getTime() - RATE_LIMIT.windowMs);
  const [recent] = await db
    .select({ total: count(), oldest: min(enquiries.createdAt) })
    .from(enquiries)
    .where(
      and(eq(enquiries.senderHash, senderHash), gte(enquiries.createdAt, windowStart)),
    );

  if (recent.total >= RATE_LIMIT.max && recent.oldest) {
    const freeAt = recent.oldest.getTime() + RATE_LIMIT.windowMs;
    return {
      status: "rate-limited",
      retryAfterSeconds: Math.max(1, Math.ceil((freeAt - now.getTime()) / 1000)),
    };
  }

  const [created] = await db
    .insert(enquiries)
    .values({
      ...input,
      reference: newReference(),
      senderHash,
      idempotencyKey,
      payloadHash,
      createdAt: now,
    })
    .onConflictDoNothing({ target: enquiries.idempotencyKey })
    .returning();

  // Two requests with the same key raced and the other one won.
  if (!created) {
    const winner = await findByKey(db, idempotencyKey!);
    return replay(winner!, payloadHash);
  }

  return {
    status: "created",
    reference: created.reference,
    receivedAt: created.createdAt,
  };
}

export async function listEnquiries(
  db: Database,
  { limit, before }: { limit: number; before?: number },
) {
  const rows = await db
    .select({
      id: enquiries.id,
      reference: enquiries.reference,
      intent: enquiries.intent,
      name: enquiries.name,
      email: enquiries.email,
      organisation: enquiries.organisation,
      message: enquiries.message,
      receivedAt: enquiries.createdAt,
    })
    .from(enquiries)
    .where(before ? lt(enquiries.id, before) : undefined)
    .orderBy(desc(enquiries.id))
    .limit(limit + 1);

  const items = rows.slice(0, limit);
  return { items, next: rows.length > limit ? items[items.length - 1].id : null };
}

type EnquiryRow = typeof enquiries.$inferSelect;

async function findByKey(db: Database, key: string) {
  const [row] = await db
    .select()
    .from(enquiries)
    .where(eq(enquiries.idempotencyKey, key));
  return row as EnquiryRow | undefined;
}

function replay(row: EnquiryRow, payloadHash: string): SubmitResult {
  if (row.payloadHash !== payloadHash) return { status: "key-reused" };
  return {
    status: "replayed",
    reference: row.reference,
    receivedAt: row.createdAt,
  };
}

function hashPayload(input: EnquiryInput) {
  const { intent, name, email, organisation = null, message } = input;
  return createHash("sha256")
    .update(JSON.stringify([intent, name, email, organisation, message]))
    .digest("hex");
}

// Without a configured secret, limits simply reset when the server restarts.
const fallbackSecret = randomBytes(32);

function hashSender(sender: string) {
  const secret = process.env.SENDER_HASH_SECRET || fallbackSecret;
  return createHmac("sha256", secret).update(sender).digest("hex");
}

// No vowels, 0 or 1, so a reference can be read out over the phone.
const ALPHABET = "23456789BCDFGHJKLMNPQRSTVWXZ";

function newReference() {
  const characters = Array.from(
    randomBytes(8),
    (byte) => ALPHABET[byte % ALPHABET.length],
  );
  return `EC-${characters.join("")}`;
}
