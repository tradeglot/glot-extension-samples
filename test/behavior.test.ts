import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findInputs } from "../samples/list-inputs/src/index";
import { plotRows } from "../samples/plot-summary/src/index";
import { parseRates, RATES_URL } from "../samples/reference-rates/src/index";
import { rows } from "../samples/bar-inspector/src/index";
import { summarize } from "../samples/honest-summary/src/index";
import { riskEdit, RISK_BLOCK } from "../samples/insert-risk-block/src/index";
import { sessionAt } from "../samples/session-shading/src/index";
import { activate } from "./samples";

const STRATEGY = `glot 0.3

strategy "Demo" (overlay = true)

if close > open {
    trade.buy(size = risk_pct(1%), sl = dist.price(4), reason = "up")
}
`;

describe("session shading", () => {
  it("picks the later session where sessions overlap", () => {
    expect(sessionAt(Date.UTC(2025, 0, 2, 3))?.name).toBe("Asia");
    expect(sessionAt(Date.UTC(2025, 0, 2, 7))?.name).toBe("London");
    expect(sessionAt(Date.UTC(2025, 0, 2, 13))?.name).toBe("New York");
    expect(sessionAt(Date.UTC(2025, 0, 2, 22))).toBeNull();
  });

  it("shades one bar per session hour, with the permissions of its manifest", async () => {
    const candles = [3, 13, 22].map((h) => ({
      time: Date.UTC(2025, 0, 2, h),
      open: 1,
      high: 2,
      low: 1,
      close: 2,
    }));
    const ops = (await activate("session-shading", { candles })).drawOverlay("sessions");
    expect(ops.filter(([name]) => name === "fillRect")).toHaveLength(2);
    expect(ops.at(-1)).toEqual(["restore"]);
  });
});

describe("honest summary", () => {
  const report = JSON.parse(readFileSync(new URL("./report-sample.json", import.meta.url), "utf8"));

  it("shows both segments in the international number format", () => {
    const table = summarize(report)[0];
    expect(table?.kind).toBe("table");
    if (table?.kind !== "table") return;
    expect(table.columns).toEqual(["", "In-sample", "Out-of-sample"]);
    expect(table.rows[1]![1]).toMatch(/^-?\d{1,3}(,\d{3})*(\.\d+)? USD$/);
  });

  it("flags missing costs and few trades, and always states the risk", () => {
    const texts = summarize({ ...report, costs: { included: false } })
      .filter((b) => b.kind === "text")
      .map((b) => (b.kind === "text" ? b.text : ""));
    expect(texts.some((t) => t.startsWith("Costs are not included"))).toBe(true);
    expect(texts.at(-1)).toContain("risk of loss");
  });
});

describe("insert risk block", () => {
  it("proposes the block right after the declaration", () => {
    const edit = riskEdit(STRATEGY);
    expect(typeof edit).toBe("object");
    if (typeof edit === "string") return;
    expect(edit.old).toBe('strategy "Demo" (overlay = true)\n');
    expect(edit.new).toBe(edit.old + RISK_BLOCK);
  });

  it("refuses indicators and files that already have a risk block", () => {
    expect(riskEdit('glot 0.3\nindicator "x"\n')).toMatch(/No strategy/);
    expect(riskEdit(STRATEGY + RISK_BLOCK)).toMatch(/already/);
  });

  it("goes through the user's review, never a silent save", async () => {
    const file = { path: "demo.glot", text: STRATEGY };
    const rec = await activate("insert-risk-block", { file });
    await rec.commands.get("insert-risk-block")!();
    expect(rec.proposed).toHaveLength(1);
    expect(rec.logs).toEqual(["Risk block added."]);
  });
});

describe("bar inspector", () => {
  it("lists the newest bars first with change from the previous close", () => {
    const bars = [
      { time: Date.UTC(2025, 0, 2, 0, 0), open: 1, high: 2, low: 1, close: 2 },
      { time: Date.UTC(2025, 0, 2, 0, 15), open: 2, high: 4116.4, low: 2, close: 4116.4 },
    ];
    const r = rows(bars);
    expect(r[0]).toEqual({
      time: "2025-01-02 00:15 UTC",
      close: "4,116.40",
      range: "4,114.40",
      change: "4,114.40",
    });
    expect(r[1]!.change).toBe("");
  });
});

describe("list inputs", () => {
  const text = `glot 0.3
strategy "Demo"
input len = 40 (title = "Length", min = 5)
// input old = 1
input label = "a (b)" (title = "Label")
`;

  it("finds declarations and skips comments", () => {
    expect(findInputs(text)).toEqual([
      { line: 3, name: "len", value: "40" },
      { line: 5, name: "label", value: '"a (b)"' },
    ]);
  });

  it("writes them to the output", async () => {
    const rec = await activate("list-inputs", { file: { path: "demo.glot", text } });
    await rec.commands.get("list-inputs")!();
    expect(rec.logs[0]).toBe("demo.glot: 2 inputs");
    expect(rec.logs[1]).toContain("line 3: len = 40");
  });
});

describe("plot summary", () => {
  it("skips empty bars and handles a plot with no values", () => {
    expect(plotRows({ EMA: [null, 4116.4, 4000, null], Off: [null, null] })).toEqual([
      { title: "EMA", last: "4,000.00", low: "4,000.00", high: "4,116.40" },
      { title: "Off", last: "n/a", low: "n/a", high: "n/a" },
    ]);
  });
});

describe("reference rates", () => {
  const csv = "KEY,CURRENCY,TIME_PERIOD,OBS_VALUE\r\nEXR.D.USD,USD,2026-12-22,1.069\r\n";

  it("reads columns by name and refuses another format", () => {
    expect(parseRates(csv)).toEqual([{ currency: "USD", date: "2026-12-22", value: "1.069" }]);
    expect(() => parseRates("<html></html>")).toThrow(/unexpected/);
  });

  it("calls only the host its manifest lists", async () => {
    const asked: string[] = [];
    const { ctx } = await activate("reference-rates", {
      fetch: (url) => (asked.push(url), new Response(csv)),
    });
    await ctx.fetch(RATES_URL);
    expect(asked).toEqual([RATES_URL]);
  });
});
