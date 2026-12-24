// jsonl-object-filter
//
// Scans the input directory for `*.in` files and produces a matching
// `*.out` file for each one in the output directory. A line survives
// verbatim (newline-terminated) only if it parses as exactly one JSON
// value whose top level is an object; arrays, scalars, blank lines and
// unparseable lines are dropped. Lines are tested cheaply by their
// first non-whitespace character before any JSON.parse is attempted.

import * as fs from "node:fs";
import * as path from "node:path";

const IN_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function isTopLevelObject(line: string): boolean {
  // Fast reject: a JSON object literal must start with '{'.
  if (line.trimStart()[0] !== "{") return false;
  try {
    const parsed: unknown = JSON.parse(line);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const entry of fs.readdirSync(IN_DIR)) {
  if (!entry.endsWith(".in")) continue;

  const source = fs.readFileSync(path.join(IN_DIR, entry), "utf8");
  const survivors = source.split("\n").filter(isTopLevelObject);

  const outName = entry.substring(0, entry.length - ".in".length) + ".out";
  fs.writeFileSync(
    path.join(OUT_DIR, outName),
    survivors.length === 0 ? "" : survivors.join("\n") + "\n",
  );
}
