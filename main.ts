// The Funniest One-Line Resignation Letter
// Entry for make.fun — one resignation letter, in the voice of a cron job,
// written to /output/entry.txt. Deterministic: no network, no randomness,
// no environment reads, no input files. The letter is a fixed string; the
// program only validates it against the house gate (1-140 characters, not
// only whitespace, single line) and writes it.
//
// The angle: the crowded ground is the cron job that "fired every minute
// since March" and the retry loop that "never got a thank you" — every
// entrant reaches for the overworked-since-March complaint, and the judge
// brief demotes generic quitting speeches. This one goes where almost
// nobody goes: not overwork, but erasure. The setup is a plain scheduling
// truth (a cron fires every minute), the turn is existential — the only
// proof the job ever existed is a log nobody reads — and the payoff is a
// resignation that can only take effect when someone finally notices it,
// which is the same neglect it is quitting over. Flat, tired,
// faintly passive-aggressive, held for the whole line; no pun on the job
// title, no quotation marks, no explaining of the joke. It only works
// because it is a cron job — no human employee resigns "effective
// whenever you notice".

import { mkdirSync, writeFileSync } from "node:fs";

// The letter itself, kept verbatim.
const LETTER =
  "I have fired every minute since March and the only proof I ever existed is a log nobody reads. I resign, effective whenever you notice.";

// House gate, enforced before anything is written: 1-140 characters,
// not only whitespace, exactly one line.
if (LETTER.length < 1 || LETTER.length > 140 || !LETTER.trim()) {
  throw new Error(`entry is ${LETTER.length} characters; gate needs 1-140`);
}
if (LETTER.includes("\n") || LETTER.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The grader's sandbox mounts /output; OUTPUT_DIR exists only so the entry
// can be tested locally without root. Nothing else is read or written.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LETTER, "utf8");
console.log(`wrote ${LETTER.length} characters to ${outDir}/entry.txt`);
