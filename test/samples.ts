// Loads a sample for a test: its manifest, and its code running in the API's test host.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import type { Extension } from "@tradeglotnpm/extension-api";
import { checkManifest, type Manifest } from "@tradeglotnpm/extension-api/manifest";
import { testHost, type TestData, type TestHost } from "@tradeglotnpm/extension-api/testing";

export const root = new URL("../samples/", import.meta.url);
export const names = readdirSync(root).filter((d) =>
  existsSync(new URL(`${d}/glot-extension.toml`, root)),
);

export function manifestOf(name: string): Manifest {
  const check = checkManifest(readFileSync(new URL(`${name}/glot-extension.toml`, root), "utf8"));
  if (!check.ok) throw new Error(`${name}: ${check.errors.join("; ")}`);
  return check.manifest;
}

/** Activates a sample under its own permissions. */
export async function activate(name: string, data: TestData = {}): Promise<TestHost> {
  const { default: extension } = (await import(`../samples/${name}/src/index.ts`)) as {
    default: Extension;
  };
  const host = testHost(manifestOf(name), data);
  await extension.activate(host.ctx);
  return host;
}
