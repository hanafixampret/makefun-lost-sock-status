import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day 47 behind the dryer. I've started a new life with a dust bunny. Tell my pair I never loved him.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// one line, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is 1-120`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
