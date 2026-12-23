import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

/** A fresh SQLite file, because libSQL's :memory: mode forgets data between transactions. */
export function temporaryDatabaseUrl() {
  const directory = mkdtempSync(path.join(tmpdir(), "even-cargo-"));
  return `file:${path.join(directory, "test.db").replaceAll("\\", "/")}`;
}
