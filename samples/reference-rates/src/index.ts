// Network sample: calls one listed host with `ctx.fetch` and shows the answer in a side panel.
// The sandbox sends `Origin: null`, so the service has to allow any origin; the ECB's does.
import { defineExtension } from "@tradeglotnpm/extension-api";

const CURRENCIES = ["USD", "GBP", "JPY", "CHF"];
export const RATES_URL = `https://data-api.ecb.europa.eu/service/data/EXR/D.${CURRENCIES.join("+")}.EUR.SP00.A?lastNObservations=1&format=csvdata`;

export interface Rate {
  currency: string;
  date: string;
  /** As published: a decimal string, never rounded here. */
  value: string;
}

/** Reads the columns it needs by name, so a new column does not break it. */
export function parseRates(csv: string): Rate[] {
  const [head = "", ...lines] = csv.trim().split(/\r?\n/);
  const columns = head.split(",");
  const [currency, date, value] = ["CURRENCY", "TIME_PERIOD", "OBS_VALUE"].map((c) =>
    columns.indexOf(c),
  ) as [number, number, number];
  if (currency < 0 || date < 0 || value < 0) throw new Error("unexpected answer from the ECB");
  return lines.map((line) => {
    const cells = line.split(",");
    return { currency: cells[currency]!, date: cells[date]!, value: cells[value]! };
  });
}

export default defineExtension({
  activate(ctx) {
    ctx.panels.register("reference-rates", {
      async render(container) {
        container.textContent = "Loading…";
        try {
          const answer = await ctx.fetch(RATES_URL);
          if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
          const rates = parseRates(await answer.text());
          const table = document.createElement("table");
          table.style.cssText = "border-spacing:0 4px;font-variant-numeric:tabular-nums";
          for (const r of rates) {
            const row = table.insertRow();
            for (const text of ["1 EUR =", r.value, r.currency]) {
              const cell = row.insertCell();
              cell.textContent = text;
              cell.style.cssText = "padding-right:8px;white-space:nowrap";
            }
          }
          const note = document.createElement("p");
          note.textContent = `Source: European Central Bank, ${rates[0]?.date ?? "no date"}. Reference rates, not trading prices.`;
          note.style.color = "var(--tg-muted)";
          container.replaceChildren(table, note);
        } catch (e) {
          container.textContent = `Could not load the rates: ${(e as Error).message}`;
        }
      },
    });
  },
});
