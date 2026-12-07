// make.fun entry: "One Line Only: The Late-for-Work Excuse Contest"
// (u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40).
//
// The program writes one line (at most 120 characters): the funniest
// excuse for being late to work, to /output/entry.txt, and checks the
// gate limit itself before writing, so a local run surfaces problems
// before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my GPS took me to the office I quit in 2019, and the guard still waved me in.";
const MAX_CHARS = 120;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
