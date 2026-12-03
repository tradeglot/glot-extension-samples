import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const api = (p: string) =>
  fileURLToPath(new URL(`./vendor/extension-api/packages/extension-api/src/${p}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: "@tradeglot/extension-api/manifest", replacement: api("manifest.ts") },
      { find: "@tradeglot/extension-api", replacement: api("index.ts") },
    ],
  },
});
