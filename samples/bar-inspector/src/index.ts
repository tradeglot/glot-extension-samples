// Panel sample: renders the last bars as a table inside the extension's sandbox.
import { defineExtension, type Bar } from "@tradeglot/extension-api";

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
      render(container) {
        container.textContent = "Loading…";
        void ctx.data.candles().then((bars) => {
          const table = document.createElement("table");
          const head = table.insertRow();
          for (const h of ["Time", "Close", "Range", "Change"]) head.insertCell().textContent = h;
          for (const r of rows(bars)) {
            const tr = table.insertRow();
            for (const v of [r.time, r.close, r.range, r.change]) tr.insertCell().textContent = v;
          }
          container.replaceChildren(table);
        });
      },
    });
  },
});
