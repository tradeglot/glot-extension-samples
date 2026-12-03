// Every sample: its manifest passes the registry checks, and its code registers exactly the
// ids its manifest contributes.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkManifest } from "@tradeglot/extension-api/manifest";
import { fakeContext } from "./fake-context";

const root = new URL("../samples/", import.meta.url);
const samples = readdirSync(root).filter((d) =>
  existsSync(new URL(`${d}/glot-extension.toml`, root)),
);
const CODE_KINDS = ["commands", "panels", "chartOverlays", "reportSections"] as const;

describe.each(samples)("%s", (name) => {
  const text = readFileSync(new URL(`${name}/glot-extension.toml`, root), "utf8");
  const check = checkManifest(text);
  const manifest = check.manifest as {
    extension: { main?: string };
    contributes: Record<string, { id: string; path?: string }[]>;
  };

  it("has a valid manifest", () => {
    expect(check.errors).toEqual([]);
  });

  it("registers what the manifest contributes", async () => {
    if (!manifest.extension.main) return;
    const mod = await import(`../samples/${name}/src/index.ts`);
    const rec = fakeContext();
    await mod.default.activate(rec.ctx);
    for (const kind of CODE_KINDS) {
      const want = (manifest.contributes[kind] ?? []).map((c) => c.id).sort();
      expect([...rec.registered[kind]!.keys()].sort(), kind).toEqual(want);
    }
  });

  it("ships every theme file it names", () => {
    for (const t of manifest.contributes.themes ?? []) {
      expect(existsSync(new URL(`${name}/${t.path}`, root))).toBe(true);
    }
  });
});

describe("themes", () => {
  it("never define money-mode colors (gold real money, teal paper)", () => {
    for (const name of samples) {
      const dir = new URL(`${name}/themes/`, root);
      if (!existsSync(dir)) continue;
      for (const f of readdirSync(dir)) {
        const keys = Object.keys(JSON.parse(readFileSync(new URL(f, dir), "utf8")));
        expect(keys.filter((k) => /gold|teal|real|paper/i.test(k))).toEqual([]);
      }
    }
  });
});
