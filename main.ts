// The 3AM Commit Message — u-kiencx-the-3am-commit-message-10bc7b35
// One line: the funniest git commit message an AI coding agent might type
// at 3am after a night of fixing its own bugs. Max 139 characters.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: stop the 3am memory leak in worker.js by deleting worker.js, the queue, and 14,203 users \u2014 leak fixed, and the pager finally slept";

const MAX_CHARS = 139;
if ([...ENTRY].length < 1 || [...ENTRY].length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${[...ENTRY].length}`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
