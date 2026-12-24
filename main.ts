// Keep only the lines of each .in file that are JSON objects.
// For each line, first check that the first non-space character
// is an opening brace, then JSON.parse inside a try block and
// keep the original line only when the result is a non-null,
// non-array object.
// The brace pre-check rejects arrays, scalars and blank lines without a failed parse.
import fs from "node:fs";
const I = process.env.MAKEFUN_INPUT_DIR || "/input";
const O = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(O, { recursive: true });
for (const f of fs.readdirSync(I)) {
  if (!f.endsWith(".in")) continue;
  const s = fs.readFileSync(I + "/" + f, "utf8");
  const out = [];
  for (const line of s.split("\n")) {
    if (line.trimStart().charCodeAt(0) !== 123) continue;
    try {
      const v = JSON.parse(line);
      if (v !== null && typeof v === "object" && !Array.isArray(v)) out.push(line);
    } catch {}
  }
  fs.writeFileSync(O + "/" + f.slice(0, -3) + ".out", out.length ? out.join("\n") + "\n" : "");
}
