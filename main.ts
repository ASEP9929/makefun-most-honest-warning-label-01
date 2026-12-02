// The Most Honest Warning Label for Humans
// Writes a single-line warning label for the box of a human being to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "WARNING: Says \"I'm fine\" while visibly falling apart, then wonders why nobody noticed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
