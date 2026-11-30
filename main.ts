// Funniest Robot Vacuum Dating Bio — make.fun entry.
// Writes one line, max 160 chars: the funniest dating-app bio a robot
// vacuum would write about itself, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Professional floor-licker. I suck — literally, that's the job. Swipe right if your crumbs need a committed relationship.";

// The gate accepts 1-160 UTF-8 characters; fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
