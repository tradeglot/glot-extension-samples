# Insert risk block

Command that proposes a risk block for the strategy in the active file; you review the diff.

- Extension point: command
- Permissions: `editor.read`, `editor.propose` ([`glot-extension.toml`](glot-extension.toml))
- Code: [`src/index.ts`](src/index.ts)

Reads the active file, builds one edit and proposes it. The user sees a diff and decides; nothing is saved silently.

**Try it:** Open a strategy and press Ctrl+Alt+R (Command+Option+R on a Mac), or use the button on the extension's card.
