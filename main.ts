// Pets Complain: One Line, One Laugh — entry program.
// Writes the entry's single complaint line to /output/entry.txt.
// Run with Node 22.18+ (or Node 22.6+ with --experimental-strip-types).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, in a cat's voice, complaining about its human.
// 84 characters — inside the gate's 1..140 range.
export const LINE =
  "You shut the bathroom door like I don't pay rent in dead mice and emotional support.";

// The grader's output path; ENTRY_OUT exists only so the entry can be
// tested locally without touching /output.
export const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";

// The sealed gate, mirrored locally: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space. A line that fails it is
// never judged, so refuse to write one instead of shipping it.
export function validateEntry(text: string): string | null {
  if (text.length < 1 || text.length > 140) {
    return `entry must be 1..140 characters, got ${text.length}`;
  }
  if (text.trim().length === 0) {
    return "entry must not be only white space";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  return null;
}

const problem = validateEntry(LINE);
if (problem !== null) {
  console.error(`invalid entry: ${problem}`);
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT}`);
