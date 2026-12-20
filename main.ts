import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One more story, please? I give you my blue cup, the good one, not the leaky dinosaur one.";
const MAX_ENTRY_CHARS = 120;

function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be one line only");
  }
}

validateEntry(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
