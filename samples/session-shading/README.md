# Session shading

Shades the Asian, London and New York sessions behind the candles.

- Extension point: chart overlay
- Permissions: `chart.overlay`, `data.read` candles ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Draws one rectangle per bar with the chart's own scales. It asks for `data.read = ["candles"]` because an overlay without it gets no bars.

**Try it:** Turn the extension on; the shading appears behind the candles of an intraday chart.
