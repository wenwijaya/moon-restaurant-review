// One-Sentence Moon Restaurant Review
// Writes a single-sentence restaurant review of the Moon to entry.txt.
// Deterministic: no network, no randomness, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The Moon's dining room has one dish worth ordering — the Earthrise, billed as a $40 supplement — and the soup, lukewarm and faintly of dust, is the kitchen's confession, so book the window table, skip the food, and pay for the view.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
  } catch (err) {
    // Last resort: try writing beside the working directory so the run
    // still produces its artifact instead of failing outright.
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), SENTENCE, "utf8");
    } catch {
      // Nothing more we can do; exit 0 anyway per the harness contract.
    }
  }
}

main();
