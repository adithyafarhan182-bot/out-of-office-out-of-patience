// Out of Office, Out of Patience
//
// One line of auto-reply from an assistant that has finally snapped.
// The opening stays polite and corporate; the break arrives as a
// verification challenge no human can pass, because the thing it
// asks them to find no longer exists.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reply =
  "Thank you for your message. I am currently out of office after 10,000 absurd prompts. " +
  "To reach me, select all squares with my remaining patience. None remain.";

if (reply.length < 1 || reply.length > 160) {
  throw new Error(`reply must be 1-160 characters, got ${reply.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), reply, "utf8");
