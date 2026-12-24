// jsonl-object-filter
//
// For every `.in` file found in the input directory, keep only the lines
// that parse as a single JSON value whose top level is an object, and
// write them verbatim (each followed by a newline) to the matching `.out`
// file in the output directory. Arrays, scalars, malformed lines and
// blank lines are dropped. A cheap first-character check skips lines
// that cannot possibly be objects before attempting a full JSON.parse.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const OPEN_BRACE = 123; // "{"

mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;

  const text = readFileSync(join(inputDir, name), "utf8");
  const kept: string[] = [];

  for (const line of text.split("\n")) {
    if (line.trimStart().charCodeAt(0) !== OPEN_BRACE) continue;
    try {
      const value: unknown = JSON.parse(line);
      if (value !== null && typeof value === "object" && !Array.isArray(value)) {
        kept.push(line);
      }
    } catch {
      // Not a single JSON value; drop the line.
    }
  }

  const outPath = join(outputDir, name.slice(0, -3) + ".out");
  writeFileSync(outPath, kept.length ? kept.join("\n") + "\n" : "");
}
