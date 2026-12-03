import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { rows } from "../samples/bar-inspector/src/index";
import { summarize } from "../samples/honest-summary/src/index";
import { riskEdit, RISK_BLOCK } from "../samples/insert-risk-block/src/index";
import ext from "../samples/insert-risk-block/src/index";
import { sessionAt } from "../samples/session-shading/src/index";
import { fakeContext } from "./fake-context";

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
    const rec = fakeContext(STRATEGY);
    await ext.activate(rec.ctx);
    const run = rec.registered.commands!.get("insert-risk-block") as () => Promise<void>;
    await run();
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
