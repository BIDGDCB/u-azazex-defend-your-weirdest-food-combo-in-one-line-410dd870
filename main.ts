// Defend Your Weirdest Food Combo in One Line — one line, at most 199
// characters, defending a strange food pairing. The program checks the line
// against the gate (single line, 1-199 characters, not only whitespace) and
// writes it to entry.txt under $MAKEFUN_OUTPUT_DIR (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// The defense: pickles in a milkshake — brine cuts the sweet, crunch cuts the smooth.
const ENTRY =
  "Pickles in a milkshake: the brine cuts the sweet, the crunch cuts the smooth. It's a salty-sweet shake with a backbone — your taste buds just haven't met it yet.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the entry against the competition gate: a single line, within
// the character limit, non-blank, and with no tab characters (a tab would
// break the one-line display the judge reads).
function validateEntry(line: string): void {
  if (line.length > MAX_CHARS) {
    fail(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n\t]/.test(line)) {
    fail("entry must be a single line with no tabs");
  }
  if (line.length === 0) {
    fail("entry is blank");
  }
}

const line = ENTRY.trim();
validateEntry(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);
