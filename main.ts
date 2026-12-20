import { mkdirSync, writeFileSync } from "node:fs";

// Toddler negotiation, in one line. The joke structure:
// 1) A polite opening bid — one more story, please.
// 2) A serious offer of payment — a prized possession, offered up.
// 3) The clarifier that reveals the stakes — the good cup is on
//    the table, not the leaky dinosaur one nobody wants.
// A toddler does not beg; a toddler negotiates, and pays in cups.

const MAX_ENTRY_CHARS = 120;
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

// The opening bid: polite, specific, impossible to refuse.
const OPENING_BID = "One more story, please?";

// The payment: the blue cup, surrendered as currency.
const PAYMENT_OFFER = "I give you my blue cup,";

// The sweetener: this is the good one, a real sacrifice.
const GOOD_CUP = "the good one,";

// The contrast: not the leaky dinosaur one — that would be an insult.
const LEAKY_CUP = "not the leaky dinosaur one.";

const ENTRY = [OPENING_BID, PAYMENT_OFFER, GOOD_CUP, LEAKY_CUP].join(" ");

function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be one line only");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/https?:\/\//i.test(entry)) {
    throw new Error("entry must not contain links");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

function writeEntry(entry: string): void {
  validateEntry(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(entry);
}

writeEntry(ENTRY);
