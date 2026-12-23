// Panel sample: renders the last bars as a table inside the extension's sandbox.
import { defineExtension, type Bar } from "@tradeglotnpm/extension-api";

export interface Row {
  time: string;
  close: string;
  range: string;
  change: string;
}

const fmt = (v: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 5 });

/** The last `count` bars, newest first, with range and change from the previous close. */
export function rows(bars: Bar[], count = 10): Row[] {
  const out: Row[] = [];
  for (let i = bars.length - 1; i >= 0 && out.length < count; i--) {
    const b = bars[i]!;
    const prev = bars[i - 1];
    out.push({
      time: new Date(b.time).toISOString().replace("T", " ").slice(0, 16) + " UTC",
      close: fmt(b.close),
      range: fmt(b.high - b.low),
      change: prev ? fmt(b.close - prev.close) : "",
    });
  }
  return out;
}

export default defineExtension({
  activate(ctx) {
    ctx.panels.register("bar-inspector", {
      // Runs each time the panel is shown, so the table always has the newest bars.
      async render(container) {
        const list = rows(await ctx.data.candles());
        if (!list.length) {
          container.textContent = "No candles on the chart yet.";
          return;
        }
        const table = document.createElement("table");
        table.style.cssText = "border-spacing:16px 4px;font-variant-numeric:tabular-nums";
        const head = table.createTHead().insertRow();
        for (const title of ["Time", "Close", "Range", "Change"]) {
          const th = document.createElement("th");
          th.textContent = title;
          th.style.cssText = "text-align:left;font-weight:400;color:var(--tg-muted)";
          head.append(th);
        }
        const body = table.createTBody();
        for (const r of list) {
          const tr = body.insertRow();
          for (const v of [r.time, r.close, r.range, r.change]) tr.insertCell().textContent = v;
        }
        container.append(table);
      },
    });
  },
});
