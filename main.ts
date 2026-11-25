import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Till Firmware Do Us Part — a robot's wedding vow, one sentence, under 200 chars.
// Winner-learnings applied: concrete machine scene (RAID mirror), one joke,
// twist NOUN at the end ("redundancy") that flips the romantic opening,
// second emotional beat (if one of us fails, the other still holds us),
// no saturated trope (no firmware update / reboot / factory reset / warranty / backup).
const ENTRY =
  "I vow to mirror your heart like my drives mirror each other, so if one of us fails, the other still holds the whole of us \u2014 my favorite redundancy.";

const outPath = process.argv[2] ?? "/output/entry.txt";

// Guard the gate before writing: the sealed scorer requires UTF-8 text of
// 1-200 characters, not only whitespace, in exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
