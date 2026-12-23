<!-- tradeglot:header -->
<div align="center">

# Glot Extension Samples

**Small, complete Glot Studio extensions, one for each extension point. Copy one to start your own.**

[![Status](https://img.shields.io/badge/for%20API-1.0-0b1f3a)](#status)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Part of TradeGlot](https://img.shields.io/badge/part%20of-TradeGlot-0b1f3a)](https://github.com/tradeglot)

[Language spec](https://github.com/tradeglot/glot-spec) · [All repositories](https://github.com/tradeglot) · [tradeglot.com](https://tradeglot.com)

</div>
<!-- /tradeglot:header -->

Small, complete extensions for [Glot Studio](https://studio-preview.tradeglot.com/), covering every extension point and every permission of the [Glot Extension API 1.0](https://github.com/tradeglot/glot-extension-api). Copy one to start your own; the samples are MIT licensed.

<a id="status"></a>

> **Status: complete for API 1.0.** Every sample runs in Glot Studio, which is in beta.

| Sample                                               | Point          | Permissions                          | What it does                                                                                 |
| ---------------------------------------------------- | -------------- | ------------------------------------ | -------------------------------------------------------------------------------------------- |
| [`bar-inspector`](samples/bar-inspector)             | Panel (bottom) | `data.read` candles                  | A bottom panel that lists the last bars of the chart with their range and change.            |
| [`high-contrast-theme`](samples/high-contrast-theme) | Theme          | none                                 | Dark and light interface colors with stronger contrast between text and background.          |
| [`honest-summary`](samples/honest-summary)           | Report section | `data.read` report                   | Puts in-sample and out-of-sample results side by side and flags what the backtest left out.  |
| [`insert-risk-block`](samples/insert-risk-block)     | Command        | `editor.read`, `editor.propose`      | Command that proposes a risk block for the strategy in the active file; you review the diff. |
| [`list-inputs`](samples/list-inputs)                 | Command        | `editor.read`                        | A command that writes the inputs of the active file, with their line numbers, to the output. |
| [`plot-summary`](samples/plot-summary)               | Panel (side)   | `data.read` series                   | A side bar tab with the last value, low and high of every line the running script plots.     |
| [`reference-rates`](samples/reference-rates)         | Panel (side)   | `network` data-api.ecb.europa.eu     | A side bar tab with the euro reference rates the European Central Bank published last.       |
| [`session-shading`](samples/session-shading)         | Chart overlay  | `chart.overlay`, `data.read` candles | Shades the Asian, London and New York sessions behind the candles.                           |

## Try them

```bash
pnpm install
pnpm build
```

Then open Glot Studio, choose **Extensions** in the side bar, press **Load from a folder** and pick a folder such as `samples/session-shading`. The Studio shows what the extension asks for, runs it in a sandbox, and forgets it when you reload the page.

## Start your own

1. Copy the closest folder in `samples/` and change `id`, `name`, `publisher` and `description` in its `glot-extension.toml`. The `id` starts with your publisher name.
2. Ask for the fewest permissions that work. No permission lets an extension trade, read broker accounts or deploy a strategy.
3. Write `src/index.ts`. Tests run it with `testHost`, which refuses the same calls the Studio refuses.
4. Run `pnpm build && pnpm check-samples`, and load the folder in the Studio.
5. To publish, open a pull request that adds your folder to [`extensions/`](https://github.com/tradeglot/glot-studio/tree/main/extensions) in Glot Studio, where TradeGlot reviews it.

## How the samples are checked

`pnpm test` checks each manifest, activates the code in a test host that enforces the manifest, and fails when the code registers anything other than what the manifest contributes, or when a point or permission has no sample. `pnpm check-samples` runs the registry's package check on the built folders.

The Extension API package is not on npm yet, so a built copy is in `vendor/extension-api/`; refresh it with `pnpm sync-api` from a `glot-extension-api` checkout next to this one.

## Develop

```bash
pnpm install
just check
```

License: MIT. Contributions need a signed [CLA](CLA.md); see [CONTRIBUTING.md](CONTRIBUTING.md). Names and logos: [TRADEMARKS.md](TRADEMARKS.md).

<!-- tradeglot:footer -->

## Part of the Glot language project

Glot is the trading language of [TradeGlot](https://tradeglot.com), the platform that connects traders' accounts, code and AI tools in one place. Glot brings Pine Script and MQL ideas into one deterministic, AI-friendly language; try it in [Glot Studio (Beta)](https://studio-preview.tradeglot.com/). Glot Studio is in beta; each repository states its own version and status.

<details>
<summary>All open repositories</summary>

| Area                   | Repository                                                                | What it is                                         |
| ---------------------- | ------------------------------------------------------------------------- | -------------------------------------------------- |
| Language and standards | [glot-spec](https://github.com/tradeglot/glot-spec)                       | The language specification and grammar             |
|                        | [tgs](https://github.com/tradeglot/tgs)                                   | TradeGlot Standards and conformance suites         |
| Formats and protocols  | [glot-engine-protocol](https://github.com/tradeglot/glot-engine-protocol) | Front end to engine protocol and TypeScript client |
|                        | [glot-report-schema](https://github.com/tradeglot/glot-report-schema)     | Backtest report format and validator               |
|                        | [glot-candle-format](https://github.com/tradeglot/glot-candle-format)     | Market data format and Python library              |
| Building blocks        | [glot-charts](https://github.com/tradeglot/glot-charts)                   | Financial chart library for the web                |
|                        | [glot-extension-api](https://github.com/tradeglot/glot-extension-api)     | API for Glot Studio extensions                     |
|                        | **glot-extension-samples** (this repository)                              | Sample extensions                                  |
|                        | [glot-studio](https://github.com/tradeglot/glot-studio)                   | Open web IDE for Glot                              |
|                        | [glot-sdk](https://github.com/tradeglot/glot-sdk)                         | TypeScript, Python and Go SDKs                     |
| AI and learning        | [glot-mcp](https://github.com/tradeglot/glot-mcp)                         | MCP server interface for AI assistants             |
|                        | [mcp-hub](https://github.com/tradeglot/mcp-hub)                           | Hosted TradeGlot MCP server: setup and tools       |
|                        | [glot-skills](https://github.com/tradeglot/glot-skills)                   | Agent Skills for writing Glot                      |
|                        | [glot-examples](https://github.com/tradeglot/glot-examples)               | Sample indicators and strategies                   |
|                        | [vscode-glot](https://github.com/tradeglot/vscode-glot)                   | VS Code extension                                  |

</details>
<!-- /tradeglot:footer -->
