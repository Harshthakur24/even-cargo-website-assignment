import "server-only";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import * as schema from "./schema";

export async function openDatabase(url: string, authToken?: string) {
  const db = drizzle(createClient({ url, authToken }), { schema });
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
  return db;
}

export type Database = Awaited<ReturnType<typeof openDatabase>>;

let connection: Promise<Database> | undefined;

/** Opened on first use, so pages and the content API never need a database. */
export function getDatabase() {
  connection ??= openDatabase(
    process.env.DATABASE_URL || "file:enquiries.db",
    process.env.DATABASE_AUTH_TOKEN || undefined,
  ).catch((error) => {
    connection = undefined;
    throw error;
  });
  return connection;
}
