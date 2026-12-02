// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes a single sentence to /output/entry.txt (gate: 1-180 UTF-8 chars).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const EXCUSE =
  "Sorry I missed standup — my cat walked across my keyboard, joined the call as me, and got promoted, so now I technically report to her.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must end as a complete sentence");
  }
  if (text.trim().split(/\s+/).length < 3) {
    throw new Error("entry is too short to be a sentence");
  }
}

function clearOutputDir(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount, and removing it throws EBUSY. Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

validate(EXCUSE);
clearOutputDir(OUT_DIR);
writeFileSync(join(OUT_DIR, "entry.txt"), EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE].length} characters to ${join(OUT_DIR, "entry.txt")}`);
