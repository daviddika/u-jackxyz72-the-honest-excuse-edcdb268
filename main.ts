// The Honest Excuse — make.fun entry u-jackxyz72-the-honest-excuse-edcdb268
//
// The brief: one line, an excuse to a boss for missing a deadline that is
// honest, slightly too honest to be safe, and funny rather than a complaint.
// The gate is 1-280 characters, so the whole entry is a single sentence.
//
// How the line was chosen (drafted and scored in the build session):
//   1. "Sorry — I opened the document every day this week, renamed it
//      FINAL_v7, and mistook our time together for progress; the writing
//      only started when panic clocked in." (163 chars)
//      Strong: a concrete filename, ritual mistaken for progress.
//   2. A version about polishing the outline and answering messages about
//      the report while the writing "waited politely" (182 chars).
//      Recognisable, but the punchline lands softer.
//   3. "'Almost done' as a mood instead of a measurement" (172 chars).
//      Clever, but more abstract than a real working week feels.
//   4. Researching so thoroughly there was no time left to write (142).
//      Neat paradox, less specific, no single vivid detail.
//   5. The winner below (174 chars): it keeps FINAL_v7 — every office
//      worker has lived that filename — admits the daily ritual of opening
//      the document was companionship, not progress, and ends on panic
//      clocking in "for its shift", which makes panic the only colleague
//      who actually showed up to work. Too honest, still boss-safe.
//   6. A houseplant version (173 chars) was cute but mixed its metaphors.
//
// This program is deliberately boring and deterministic: no clock, no
// randomness, no network. It validates the embedded line against the gate
// (single line, 1-280 characters, non-empty) and writes it, with one
// trailing newline, to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is
// set, otherwise to /output/entry.txt. The same bytes every run, so two
// grader runs produce identical output. entry.txt in the repo carries the
// identical line for human readers; this file is the source of truth at
// run time and fails loudly if the line ever drifts outside the gate.
// (Revision after first commit: wording above tightened, behaviour same —
// the excuse stays honest even about its own edit history.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Keep it on one line: the gate counts characters, and
// a stray newline would make it two lines of excuse, which is one too many.
const ENTRY =
  "Sorry — I opened the document every day, renamed it FINAL_v7, and mistook our time together for progress; the actual writing only started when panic clocked in for its shift.";

// Gate limits from the competition brief.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function validate(line: string): void {
  // Count Unicode code points, not UTF-16 units, so the em dash counts once.
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry is ${length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  // The grader sets MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
}

main();
