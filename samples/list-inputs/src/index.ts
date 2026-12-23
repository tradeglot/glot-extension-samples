// Read-only command sample: reads the active file (`editor.read`) and writes to the output.
// It asks for no permission to propose edits, so it can never offer to change the file.
import { defineExtension } from "@tradeglotnpm/extension-api";

export interface Input {
  line: number;
  name: string;
  value: string;
}

/** The `input name = value (...)` declarations, without the ones in comments. */
export function findInputs(text: string): Input[] {
  return text.split("\n").flatMap((source, i) => {
    const m = /^\s*input\s+([A-Za-z_]\w*)[^=]*=\s*("[^"]*"|[^\s(/]+)/.exec(source);
    return m ? [{ line: i + 1, name: m[1]!, value: m[2]! }] : [];
  });
}

export default defineExtension({
  activate(ctx) {
    ctx.commands.register("list-inputs", async () => {
      const file = await ctx.editor.activeText();
      if (!file) return ctx.log("Open a Glot file first.");
      const inputs = findInputs(file.text);
      if (!inputs.length) return ctx.log(`${file.path} has no inputs.`);
      ctx.log(`${file.path}: ${inputs.length} input${inputs.length === 1 ? "" : "s"}`);
      for (const { line, name, value } of inputs) ctx.log(`  line ${line}: ${name} = ${value}`);
    });
  },
});
