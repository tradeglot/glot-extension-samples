<!-- tradeglot:header -->
<div align="center">

# Glot Extension Samples

**Small, complete Glot Studio extensions, one for each extension point. Copy one to start your own.**

[![Status](https://img.shields.io/badge/status-draft-lightgrey)](#status)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Part of TradeGlot](https://img.shields.io/badge/part%20of-TradeGlot-0b1f3a)](https://github.com/tradeglot)

[Language spec](https://github.com/tradeglot/glot-spec) · [All repositories](https://github.com/tradeglot) · [tradeglot.com](https://tradeglot.com)

</div>
<!-- /tradeglot:header -->

Small, complete Glot Studio extensions, one for each extension point of the Glot Extension API 1.0. Copy one to start your own; the samples are MIT licensed.

<a id="status"></a>

> **Status: draft, in development.** Glot Studio extensions are not available yet, and the API may change before 1.0.

| Sample                                               | Point          | Shows                                                                                                |
| ---------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------- |
| [`session-shading`](samples/session-shading)         | Chart overlay  | Drawing behind candles with the chart's scales                                                       |
| [`honest-summary`](samples/honest-summary)           | Report section | Reading a glot-report 1.0 document; in-sample and out-of-sample side by side, with the caveats first |
| [`insert-risk-block`](samples/insert-risk-block)     | Command        | Reading the active file and proposing an edit the user reviews as a diff                             |
| [`bar-inspector`](samples/bar-inspector)             | Panel          | Reading candles and rendering inside the sandbox                                                     |
| [`high-contrast-theme`](samples/high-contrast-theme) | Theme          | Colors as data, no code                                                                              |

More samples will follow until every point and permission is covered.

## How the samples are checked

`pnpm test` checks every sample's manifest with the same checker the registry uses, activates its code against a recording context, and fails when the code registers anything other than what the manifest contributes. Behavior tests cover the logic of each sample.

The Extension API types are copied into `vendor/extension-api/` until the package is published; refresh them with `pnpm sync-api` from a `glot-extension-api` checkout next to this one.

## Develop

```bash
pnpm install
just check
```

License: MIT. Contributions need a signed [CLA](CLA.md); see [CONTRIBUTING.md](CONTRIBUTING.md). Names and logos: [TRADEMARKS.md](TRADEMARKS.md).

<!-- tradeglot:footer -->

## Part of the Glot language project

Glot is the trading language of [TradeGlot](https://tradeglot.com), the platform that connects traders' accounts, code and AI tools in one place. Glot brings Pine Script and MQL ideas into one deterministic, AI-friendly language; try it in [Glot Studio (Beta)](https://studio-preview.tradeglot.com/). Everything here is in development and may change before 1.0.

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
