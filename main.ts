// The GPS Has No Idea Where You Are — u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
// Writes exactly one line (1-200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed string, no randomness, no network, no date.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have arrived at your destination. It is a field. I have never been prouder of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
