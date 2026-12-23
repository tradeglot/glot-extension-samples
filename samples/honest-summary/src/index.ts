// Report section sample: compares the two segments of a glot-report 1.x document and lists
// the caveats a reader should see first. Returns declarative blocks; the host draws them.
import { defineExtension, type ReportBlock } from "@tradeglotnpm/extension-api";

interface Money {
  amount: string;
  currency: string;
}
interface Segment {
  trades: number;
  netProfit: Money;
  maxDrawdownPct: number | null;
  profitFactor: number | null;
}
interface Report {
  costs: { included: boolean };
  trials: number;
  segments: { inSample: Segment; outOfSample: Segment };
  repaintCheck?: { status: string };
}

const pct = (v: number | null) => (v === null ? "n/a" : `${(v * 100).toFixed(2)}%`);
const ratio = (v: number | null) => (v === null ? "n/a" : v.toFixed(2));
// International format: 4,116.40 (no locale surprises).
const money = (m: Money) => {
  const [int = "0", frac] = m.amount.replace("-", "").split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${m.amount.startsWith("-") ? "-" : ""}${grouped}${frac ? `.${frac}` : ""} ${m.currency}`;
};

export function summarize(report: Report): ReportBlock[] {
  const { inSample: a, outOfSample: b } = report.segments;
  const caveats: string[] = [];
  if (!report.costs.included) caveats.push("Costs are not included; real results would be lower.");
  if (report.trials > 1)
    caveats.push(`${report.trials} parameter sets were tried on the in-sample part.`);
  if (b.trades < 30) caveats.push(`Only ${b.trades} out-of-sample trades; too few to judge.`);
  if (report.repaintCheck?.status !== "pass")
    caveats.push("The repaint check did not pass or did not run.");
  return [
    {
      kind: "table",
      columns: ["", "In-sample", "Out-of-sample"],
      rows: [
        ["Trades", String(a.trades), String(b.trades)],
        ["Net profit", money(a.netProfit), money(b.netProfit)],
        ["Profit factor", ratio(a.profitFactor), ratio(b.profitFactor)],
        ["Max drawdown", pct(a.maxDrawdownPct), pct(b.maxDrawdownPct)],
      ],
    },
    ...caveats.map((text): ReportBlock => ({ kind: "text", text })),
    {
      kind: "text",
      text: "Past results do not predict future results. Trading involves risk of loss.",
    },
  ];
}

export default defineExtension({
  activate(ctx) {
    ctx.report.registerSection("honest-summary", { render: (r) => summarize(r as Report) });
  },
});
