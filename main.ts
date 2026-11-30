// one-line-language-roast — make.fun entry
// Writes one line, a roast of a single programming language,
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: Fortran still powers the world's weather and climate models,
// so the code that predicts tomorrow's weather predates the people
// reading it. Specific, true, and the punch lands in the last few words.
const ENTRY =
  "Fortran is the only language where the code forecasting tomorrow's weather was written before the forecaster was born.";

// The gate: 1-160 UTF-8 characters, not only whitespace. The byte check
// matters because the scorer counts characters, and a multibyte character
// must never let the file slip past the gate unnoticed.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  Buffer.byteLength(ENTRY, "utf8") > 160 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
