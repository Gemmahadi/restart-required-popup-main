// Restart Required to Update: The Honest One-Line Popup
// One line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// The honesty is the joke: the update's real changelog
// is removing the user's ability to decline it.
import { mkdirSync, writeFileSync } from "node:fs";

const beats = [
  "Restart required.",
  "We fixed the bug where you could tell us no.",
];

const LINE = beats.join(" ");

// Revised pass: guard the published gate exactly — UTF-8 text of
// 1 to 199 characters, one line, not only white space.
if (LINE.trim().length === 0 || LINE.length > 199 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one line of 1-199 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
