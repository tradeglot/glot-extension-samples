# glot-extension-samples: rules for AI agents and developers

Sample Glot Studio extensions (MIT), one or more per extension point of the Glot Extension API.

## Commands

| Task                        | Command                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| Check before reporting done | `just check` (format, lint, typecheck, tests, repository checks) |
| Test one sample             | `pnpm test -t "insert risk block"`                               |
| Refresh the vendored API    | `pnpm sync-api` (needs `../glot-extension-api`)                  |

## Layout

| Path                     | Responsibility                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `samples/<name>/`        | `glot-extension.toml`, `src/index.ts` (or `themes/` for themes), `README.md`                    |
| `test/manifests.test.ts` | Every manifest passes the registry checks; code registers exactly what the manifest contributes |
| `test/behavior.test.ts`  | Logic of each sample                                                                            |
| `vendor/extension-api/`  | Copy of the API types, checker and schema; never edit by hand, run `pnpm sync-api`              |

## Rules

- A new sample: manifest, code, README and a behavior test; the manifest test picks it up by itself.
- Samples ask for the fewest permissions that work; none can trade, read accounts or deploy (no such permission exists).
- Edits to user code go through `ctx.editor.proposeEdit` (a diff the user accepts), never a silent write.
- Numbers shown to users in the international format (4,116.40); reports show both segments and the risk.
- Public repository rules: no internal paths, records or plan details (`python3 scripts/check_public.py`).
- Docs, comments and commits in US English.
