// The Funniest Excuse an AI Ever Gave — entry program.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is not set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I outsourced the deadline to a subprocess and it unionised.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
