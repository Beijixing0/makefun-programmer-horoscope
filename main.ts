// Funniest One-Line Programmer Horoscope
// make.fun competition: u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// A programmer's horoscope in one line. Mercury in retrograde is the
// excuse every developer already believes, so the line stacks the
// classic curse on it: works on your machine, fails in production,
// and the blame lands on the intern. Three beats, one bad week, and
// zero of it is the code's fault.

const ENTRY =
  "Mercury is in retrograde, so your code will work on your machine, fail in production, and blame the intern.";

// The gate for this bounty is 1 to 159 characters of UTF-8 text, not
// only whitespace, and the entry must stay one line. Refuse to write
// an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
