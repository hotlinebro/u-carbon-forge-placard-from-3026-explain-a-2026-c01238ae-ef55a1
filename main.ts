// Placard from 3026 — main.ts
// Writes one single-sentence museum wall card (year 3026, 2026 household
// object) to /output/entry.txt, then runs the kit's self-check gate:
// UTF-8 text, 1 to 280 characters, not only white space, one sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Toaster, 2026: a metal box that browned bread by briefly setting it on fire, then ejected it with a pop its owners found reassuring.";

function selfCheck(text: string): void {
  if (typeof text !== "string" || text.length < 1 || text.length > 280) {
    throw new Error(`gate failed: length ${text.length} not in 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  // One sentence: exactly one sentence-terminating full stop, at the end.
  const stops = (text.match(/\./g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("gate failed: entry must be exactly one sentence");
  }
  // No banned template words from the 2 Dec rules.
  for (const banned of ["PXIO", "quoter", "swap", "claim", "$0"]) {
    if (text.includes(banned)) {
      throw new Error(`gate failed: banned token ${banned}`);
    }
  }
}

selfCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Round-trip verification: the file on disk must be byte-identical to the
// entry the gate just passed, so a partial write can never slip through.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("gate failed: /output/entry.txt does not match entry");
}
selfCheck(written);
console.log(ENTRY);
