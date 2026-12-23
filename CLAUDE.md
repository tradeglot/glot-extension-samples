# glot-extension-samples: rules for AI agents and developers

Sample Glot Studio extensions (MIT), at least one per extension point and permission of the Glot Extension API 1.0.

## Commands

| Task                         | Command                                                                   |
| ---------------------------- | ------------------------------------------------------------------------- |
| Check before reporting done  | `just check` (format, lint, typecheck, tests, samples, repository checks) |
| Test one sample              | `pnpm test -t "insert risk block"`                                        |
| Bundle and check the samples | `pnpm build && pnpm check-samples`                                        |
| Refresh the vendored API     | `pnpm sync-api` (needs `../glot-extension-api`)                           |

## Layout

| Path                     | Responsibility                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `samples/<name>/`        | `glot-extension.toml`, `src/index.ts` (or `themes/` for themes), `README.md`                    |
| `test/manifests.test.ts` | Every manifest passes the registry checks; code registers exactly what the manifest contributes |
| `test/behavior.test.ts`  | Logic of each sample                                                                            |
| `vendor/extension-api/`  | Built copy of `@tradeglotnpm/extension-api`; never edit by hand, run `pnpm sync-api`            |

## Rules

- Run a new or changed sample in Glot Studio before merge (Extensions, Load from a folder).
- A new sample: manifest, code, README and a behavior test; the manifest test picks it up by itself.
- Samples ask for the fewest permissions that work; none can trade, read accounts or deploy (no such permission exists).
- Edits to user code go through `ctx.editor.proposeEdit` (a diff the user accepts), never a silent write.
- Numbers shown to users in the international format (4,116.40); reports show both segments and the risk.
- Public repository rules: no internal paths, records or plan details (`python3 scripts/check_public.py`).
- Docs, comments and commits in US English.
