import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": local("./src"),
      // Throws outside a React server build, which tests are not.
      "server-only": local("./tests/helpers/empty.ts"),
    },
  },
  test: { include: ["tests/**/*.test.ts"] },
});
