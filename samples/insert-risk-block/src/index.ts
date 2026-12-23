// Command sample: proposes a `risk` block (Glot spec §9.5) right after the strategy
// declaration. The user sees the diff and accepts or rejects it; nothing is saved silently.
import { defineExtension, type ProposedEdit } from "@tradeglotnpm/extension-api";

export const RISK_BLOCK = `
risk {
    max_daily_loss     = 3%
    max_open_positions = 1
}
`;

/** Builds the edit, or explains why there is none. */
export function riskEdit(text: string): ProposedEdit | string {
  if (/^\s*risk\s*\{/m.test(text)) return "This file already has a risk block.";
  const decl = /^strategy\s+"[^"]*"\s*(\([^)]*\))?[^\n]*\n/m.exec(text);
  if (!decl) return "No strategy declaration found; a risk block belongs in a strategy.";
  const old = decl[0];
  if (text.indexOf(old) !== text.lastIndexOf(old)) return "The declaration line is not unique.";
  return { old, new: old + RISK_BLOCK, reason: "Add daily loss and position limits" };
}

export default defineExtension({
  activate(ctx) {
    ctx.commands.register("insert-risk-block", async () => {
      const file = await ctx.editor.activeText();
      if (!file) return ctx.log("Open a Glot file first.");
      const edit = riskEdit(file.text);
      if (typeof edit === "string") return ctx.log(edit);
      const answer = await ctx.editor.proposeEdit(edit);
      ctx.log(answer === "accepted" ? "Risk block added." : "No change.");
    });
  },
});
