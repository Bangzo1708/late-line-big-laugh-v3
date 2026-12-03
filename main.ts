// Late Line, Big Laugh — round-3 replacement entry.
//
// THREE CANDIDATE ONE-LINE EXCUSES (genuinely different angles):
//
//   A. "I got stuck behind a funeral procession, and it felt rude to overtake the deceased."
//      Angle: deadpan politeness taken to an absurd extreme. The twist lands
//      in the final words — the excuse is not the delay itself, but the
//      speaker's refusal to be rude to a dead person.
//   B. "The bus stopped for a duck crossing the road, and honestly, so would I."
//      Angle: warm, small-town charm — the speaker sides with the duck.
//      The twist is a shrug of solidarity rather than a punch.
//   C. "I followed the detour signs until they looped back to my own street."
//      Angle: bureaucratic absurdity — roadworks so badly signed they send
//      you home. The twist is surreal, more "weird" than funny.
//
// SELECTION — candidate A wins, against the judge brief:
//   1. On-subject: all three are late-for-work excuses; no difference.
//   2. Sharpest twist: A lands its joke in the last four words
//      ("overtake the deceased") — a real punchline, not a shrug (B) or a
//      shrug of weirdness (C). The humour is in the line itself.
//   3. Freshest: funeral-procession politeness is not a stock office
//      excuse; traffic, alarms, cats and ducks are all familiar.
//   4. Tightest: one read, one breath, 83 characters, no filler words.
//      (Counted by code point: the gate caps at 140 characters, and this
//      line sits well inside it with room to spare.)
//   5. Most believable: a boss has heard "stuck behind a funeral
//      procession" before — the straight face holds right up until the
//      final clause, which is exactly where the laugh lives.
//
// The program writes the chosen line to $OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and validates the competition gate:
// UTF-8, 1 to 140 characters, a single line, not only whitespace.
// Deterministic: the same line on every run, no network, stdlib only.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I got stuck behind a funeral procession, and it felt rude to overtake the deceased.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < MIN_LENGTH || chars.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject control characters (other than none here): the gate reads the
  // file as plain UTF-8 text, so nothing invisible may ride along.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  process.umask(0o022);
  writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);
}

main();
