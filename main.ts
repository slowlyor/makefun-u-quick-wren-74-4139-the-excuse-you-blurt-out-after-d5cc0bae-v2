import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out in the first second after wiping prod:
// panicked, specific, and blaming the environment name instead of the command.
// Deterministic: the same line every run, no input, no randomness, no network.
const EXCUSE =
  "Wait — I ran that on staging! The staging database is just NAMED prod, which feels like a trap someone set specifically for me.";

if (
  [...EXCUSE].length > 140 ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes("\n")
) {
  throw new Error("Excuse must be a single line of 1-140 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
