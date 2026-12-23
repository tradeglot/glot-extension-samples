// Side panel sample: reads the plotted values of the running script (`data.read` "series").
import { defineExtension } from "@tradeglotnpm/extension-api";

export interface PlotRow {
  title: string;
  last: string;
  low: string;
  high: string;
}

const fmt = (v: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 5 });

/** One row per plot. `last` is the newest value; bars where nothing was plotted are null. */
export function plotRows(series: Record<string, (number | null)[]>): PlotRow[] {
  return Object.entries(series).map(([title, values]) => {
    let last: number | null = null;
    let low = Infinity;
    let high = -Infinity;
    for (const v of values) {
      if (v === null || !Number.isFinite(v)) continue;
      last = v;
      low = Math.min(low, v);
      high = Math.max(high, v);
    }
    return last === null
      ? { title, last: "n/a", low: "n/a", high: "n/a" }
      : { title, last: fmt(last), low: fmt(low), high: fmt(high) };
  });
}

export default defineExtension({
  activate(ctx) {
    ctx.panels.register("plot-summary", {
      async render(container) {
        const rows = plotRows(await ctx.data.series());
        if (!rows.length) {
          container.textContent = "Nothing is plotted. Run an indicator, then open this tab again.";
          return;
        }
        for (const r of rows) {
          const heading = document.createElement("h2");
          heading.textContent = r.title;
          heading.style.cssText = "font-size:13px;margin:12px 0 4px";
          const list = document.createElement("dl");
          list.style.cssText =
            "display:grid;grid-template-columns:auto 1fr;gap:2px 12px;margin:0;font-variant-numeric:tabular-nums";
          for (const [name, value] of [
            ["Last", r.last],
            ["Low", r.low],
            ["High", r.high],
          ]) {
            const dt = document.createElement("dt");
            dt.textContent = name!;
            dt.style.color = "var(--tg-muted)";
            const dd = document.createElement("dd");
            dd.textContent = value!;
            dd.style.margin = "0";
            list.append(dt, dd);
          }
          container.append(heading, list);
        }
      },
    });
  },
});
