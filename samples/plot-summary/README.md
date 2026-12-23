# Plot summary

A side bar tab with the last value, low and high of every line the running script plots.

- Extension point: panel (side)
- Permissions: `data.read` series ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Reads the values the running script plotted. Bars without a value are `null`.

**Try it:** Run an indicator, then open the **Plots** tab in the side bar.
