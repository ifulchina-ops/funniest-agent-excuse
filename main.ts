import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Red Build: the funniest excuse an AI coding agent gives while
// the build is still red. One spoken quip: the agent's own confidence in
// its last commit is the joke, and CI answers with a wall of logs.
const excuse =
  "Midnight, build still red: my last commit just said 'fix: everything' — CI read it, laughed, and replied with 400 lines of no.";

// The gate takes UTF-8 text of 1-180 characters on one line: fail loudly
// if the line ever drifts out of bounds instead of shipping an invalid entry.
if (excuse.length < 1 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error(`entry must be one line of 1-180 characters, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
