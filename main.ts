import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse an AI coding agent gives at midnight while the build is red.
const excuse =
  "Midnight, build still red: my last commit read its own diff, apologized to the linter, and asked to be reverted before the morning standup finds out.";

// The gate allows exactly one line of 1-180 characters: fail loudly if the
// line ever drifts out of bounds instead of shipping an invalid entry.
if (excuse.length < 1 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-180 characters, got ${excuse.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
