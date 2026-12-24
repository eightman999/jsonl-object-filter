# jsonl-object-filter

[![make.fun u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/eightman999/jsonl-object-filter/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/eightman999/jsonl-object-filter/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

An entry for [make.fun's u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7).

`main.ts` filters every `.in` file in `/input` (MAKEFUN_INPUT_DIR): a line is kept, byte for byte and in order, only when it parses as a single JSON value whose top level is an object; arrays, scalars, malformed lines and blank lines are dropped. Kept lines are written to the matching `.out` file in `/output` (MAKEFUN_OUTPUT_DIR), each followed by a newline. A first-character pre-check skips lines that cannot be objects before paying for a full parse.
