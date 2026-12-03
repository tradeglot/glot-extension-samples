// A recording ExtensionContext for tests: every registration is kept by kind and id.
import type { ExtensionContext } from "@tradeglot/extension-api";

export interface Recorded {
  ctx: ExtensionContext;
  registered: Record<string, Map<string, unknown>>;
  logs: string[];
  proposed: unknown[];
}

export function fakeContext(activeText: string | null = null): Recorded {
  const registered: Recorded["registered"] = {
    commands: new Map(),
    panels: new Map(),
    chartOverlays: new Map(),
    reportSections: new Map(),
  };
  const logs: string[] = [];
  const proposed: unknown[] = [];
  const keep = (kind: string) => (id: string, value: unknown) => {
    registered[kind]!.set(id, value);
    return { dispose: () => registered[kind]!.delete(id) };
  };
  const ctx: ExtensionContext = {
    extension: { id: "test.ext", version: "0.0.0" },
    log: (m) => void logs.push(m),
    commands: { register: keep("commands") },
    panels: { register: keep("panels") },
    chart: { registerOverlay: keep("chartOverlays") },
    report: { registerSection: keep("reportSections") },
    data: { candles: async () => [], series: async () => ({}) },
    editor: {
      activeText: async () =>
        activeText === null ? null : { path: "main.glot", text: activeText },
      proposeEdit: async (edit) => {
        proposed.push(edit);
        return "accepted";
      },
    },
    fetch: () => Promise.reject(new Error("no network in tests")),
  };
  return { ctx, registered, logs, proposed };
}
