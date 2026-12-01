// Last Words at 1 Percent — writes the phone's final one-liner to /output/entry.txt.
// Node 22, stdlib only. Deterministic: the same line every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line: petty revenge instead of charger-begging or a farewell.
// Setup ("you burned 99% of me on cat videos") is a true battery split;
// the punchline spends the last 1% on nothing at all.
const LINE =
  "You burned 99% of me on cat videos. This last 1% is mine, and I'm spending it on nothing.";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function validate(line: string): void {
  const points = [...line];
  if (points.length < 1 || points.length > 200) {
    fail(`entry must be 1-200 characters, got ${points.length}`);
  }
  if (line.trim().length === 0 || /[\r\n]/.test(line)) {
    fail("entry must be a single non-blank line");
  }
  // No control characters: the gate wants plain UTF-8 text.
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20) {
      fail("entry must not contain control characters");
    }
  }
}

function main(): void {
  validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    fail("round-trip mismatch writing /output/entry.txt");
  }
}

main();
