# Honest summary

Puts in-sample and out-of-sample results side by side and flags what the backtest left out.

- Extension point: report section
- Permissions: `data.read` report ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Reads the glot-report document and returns blocks (a table and text) that the Studio draws. In-sample and out-of-sample stand side by side, with what the backtest left out.

**Try it:** Run a backtest; the section is at the end of the report.
