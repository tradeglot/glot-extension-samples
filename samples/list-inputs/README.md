# List inputs

A command that writes the inputs of the active file, with their line numbers, to the output.

- Extension point: command
- Permissions: `editor.read` ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Asks only to read the active file. Its result goes to the Output panel through `ctx.log`.

**Try it:** Open a Glot file with inputs and press **List inputs** on the extension's card, then look at Output.
