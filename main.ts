// Quantum One-Liner Sprint — make.fun entry
// (u-adzinsyariif-quantum-one-liner-sprint-fbe18676).
// A small program whose output is one line: something a quantum
// computer would say.
//
// The line: superposition as the setup, a paradox as the middle, and
// a billing punchline no other entry will have. Wit first, then
// originality, in a true quantum-computer voice, landing cleanly in
// one go. Nothing explains the joke; the line quotes as it stands.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran your code in superposition. It failed and succeeded at the same time, so I billed you twice.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
