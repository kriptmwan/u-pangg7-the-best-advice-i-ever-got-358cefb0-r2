// The Best Advice I Ever Got — round 2 entry.
// One sentence about the best advice the writer ever received, written
// to /output/entry.txt. The sealed scorer requires UTF-8 text of 1-200
// characters, not only whitespace; the file holds exactly the sentence,
// with no trailing newline, so its byte size is the sentence itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ADVICE =
  "My uncle said never sign anything angry, hungry, or in a hurry \u2014 I have walked out of three bad deals by waiting until morning.";

function buildEntry(): string {
  return ADVICE;
}

function validate(text: string): number {
  // Count Unicode code points, not UTF-16 units, so the gate's
  // character limit is measured the way a reader counts characters.
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.includes("said")) {
    throw new Error("entry must quote advice someone actually gave");
  }
  return length;
}

function main(): void {
  const entry = buildEntry();
  const length = validate(entry);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(`wrote entry.txt: ${length} chars, ${Buffer.byteLength(entry, "utf8")} bytes`);
}

main();
