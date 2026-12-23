// Bundles every sample's src/index.ts into the one file its manifest names (dist/index.js).
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../samples/", import.meta.url));
const names = readdirSync(root).filter((n) => existsSync(`${root}${n}/src/index.ts`));
await Promise.all(
  names.map((n) =>
    build({
      entryPoints: [`${root}${n}/src/index.ts`],
      outfile: `${root}${n}/dist/index.js`,
      bundle: true,
      format: "esm",
      target: "es2022",
      logLevel: "warning",
    }),
  ),
);
console.log(`built ${names.length} samples`);
