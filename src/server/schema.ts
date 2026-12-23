import {
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const enquiries = sqliteTable(
  "enquiries",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    reference: text().notNull(),
    intent: text({ enum: ["partner", "general"] }).notNull(),
    name: text().notNull(),
    email: text().notNull(),
    organisation: text(),
    message: text().notNull(),
    // Keyed hash, never the address itself. Only used for rate limiting.
    senderHash: text("sender_hash").notNull(),
    idempotencyKey: text("idempotency_key"),
    payloadHash: text("payload_hash").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (table) => [
    uniqueIndex("enquiries_reference").on(table.reference),
    uniqueIndex("enquiries_idempotency_key").on(table.idempotencyKey),
    index("enquiries_sender_created").on(table.senderHash, table.createdAt),
  ],
);
