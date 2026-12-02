// Pitch a Game in One Line — entry program.
//
// Writes the one-line game pitch to output/entry.txt. The gate (RULES.txt)
// requires UTF-8 text of 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch: a roguelike told from the other side of the desk — you run the
// final boss's HR department and field time-off requests from heroes who
// keep respawning, so every "no" you stamp is another raid you have to survive.
const PITCH =
  "A roguelike where you play the final boss's HR department, denying vacation requests from heroes who keep respawning.";

// Gate limits from RULES.txt: at least 1 character, at most 140, and the
// text must not be whitespace alone.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Resolve the output directory from MAKEFUN_OUTPUT_DIR when the grader
// sets it (the grader mounts a writable /output and runs from read-only
// /bot), falling back to the repository's own output/ folder otherwise.
function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.length > 0) {
    return envDir;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

// Fail loudly instead of writing a line the gate would refuse.
function checkPitch(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Pitch must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Pitch must not be only whitespace.");
  }
}

function main(): void {
  checkPitch(PITCH);
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file must hold exactly the one pitch line.
  writeFileSync(outPath, PITCH, "utf8");
  console.log(`Wrote ${[...PITCH].length} characters to ${outPath}`);
}

// Run and fail loudly: a pitch outside the 1–140 gate would score
// Valid 0 and take no prize, so exit non-zero with the reason on
// stderr instead of silently writing a file the gate would refuse.
try {
  main();
} catch (error) {
  console.error(`Error: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
