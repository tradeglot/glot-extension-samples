# Glot Extension Samples

Small, complete Glot Studio extensions, one for each extension point of the Glot Extension API 1.0. Copy one to start your own; the samples are MIT licensed.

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
