// Every sample registers exactly what its manifest contributes, and together the samples cover
// every extension point and permission of the API.
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkTheme, manifestSchema } from "@tradeglotnpm/extension-api/manifest";
import { activate, manifestOf, names, root } from "./samples";

const CODE_POINTS = ["commands", "panels", "chartOverlays", "reportSections"] as const;

describe.each(names)("%s", (name) => {
  const manifest = manifestOf(name);

  it("registers what the manifest contributes", async () => {
    if (!manifest.extension.main) return;
    const host = await activate(name);
    for (const point of CODE_POINTS) {
      const want = (manifest.contributes[point] ?? []).map((c) => c.id).sort();
      expect([...host[point].keys()].sort(), point).toEqual(want);
    }
  });

  it("ships valid theme files", () => {
    for (const { path } of manifest.contributes.themes ?? [])
      expect(
        checkTheme(JSON.parse(readFileSync(new URL(`${name}/${path}`, root), "utf8"))),
      ).toEqual([]);
  });

  it("has a README", () => {
    expect(existsSync(new URL(`${name}/README.md`, root))).toBe(true);
  });
});

describe("the samples together", () => {
  const all = names.map(manifestOf);
  const properties = (key: string) =>
    (manifestSchema.properties as Record<string, { properties: Record<string, unknown> }>)[key]!
      .properties;

  it("cover every extension point", () => {
    const covered = new Set(all.flatMap((m) => Object.keys(m.contributes)));
    expect([...covered].sort()).toEqual(Object.keys(properties("contributes")).sort());
    const places = all.flatMap((m) => m.contributes.panels ?? []).map((p) => p.location);
    expect([...new Set(places)].sort()).toEqual(["bottom", "side"]);
  });

  it("cover every permission", () => {
    const p = all.map((m) => m.permissions ?? {});
    expect(Object.keys(properties("permissions")).sort()).toEqual(
      [...new Set(p.flatMap((x) => Object.keys(x)))].sort(),
    );
    expect(new Set(p.flatMap((x) => x.data?.read ?? []))).toEqual(
      new Set(["candles", "series", "report"]),
    );
    expect(p.some((x) => x.editor?.read && !x.editor.propose)).toBe(true);
    expect(p.some((x) => x.editor?.propose)).toBe(true);
  });
});
