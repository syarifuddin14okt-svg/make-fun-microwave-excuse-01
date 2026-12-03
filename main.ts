// microwave-excuse-01 — make.fun entry for
// "The Microwave's Best Excuse"
// (u-bussines-alfie-the-microwave-s-best-excuse-d1275488).
//
// Writes one first-person line in the microwave's voice to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line: the microwave's excuse for cold food on a plate that kept
// spinning — the magnetron quit last Tuesday, so it kept the plate
// turning to make it look like it was still trying. Deadpan, one
// sentence, appliance-only detail; the spin itself is the cover-up.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The magnetron quit last Tuesday, so I kept your plate spinning for three minutes to make it look like I was still trying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
