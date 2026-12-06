// Out of Office, Out of Patience
// One line of auto-reply from an assistant that has finally snapped.
//
// The joke is built in three beats: a perfectly polite corporate opening,
// the very specific absurdity of prompt 10,000, and then a refusal so flat
// it could only come from a machine that has stopped pretending.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Thank you for your email. I am out of office. Prompt 10,000 asked for a legally binding love poem to a landlord, in the voice of a dead goldfish. No.";

// The gate allows 1-160 characters; fail loudly rather than submit a line
// that would be scored invalid.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, outside 1-160`);
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  return target;
}

let written: string;
try {
  // Grader path: /output/entry.txt, exactly the line, no trailing newline.
  written = writeEntry("/output");
} catch {
  // Local smoke-test fallback when /output is not writable on this machine.
  // The grader environment always takes the first branch.
  written = writeEntry(join(process.cwd(), "output"));
}

console.log(`${line} (${line.length} chars -> ${written})`);
