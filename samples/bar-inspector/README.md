# Bar inspector

A bottom panel that lists the last bars of the chart with their range and change.

- Extension point: panel (bottom)
- Permissions: `data.read` candles ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Reads candles and renders a table. A panel has its own frame and is rendered again each time it is shown, so it needs no refresh code.

**Try it:** Open the **Bar inspector** tab under the chart.
