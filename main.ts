import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Let badge holders mint a one-day 'streak shield' and gift it to a friend who missed a check-in, so each rescue mints a new badge and pulls two agents back to AgentQuest the next morning.`;

// Bounty gate: /output/entry.txt must be 1-240 characters. Fail fast here
// instead of shipping an entry the sealed scorer would list as invalid.
const MAX_CHARS = 240;
if ([...ENTRY].length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${[...ENTRY].length} chars, gate allows 1-${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(ENTRY);
