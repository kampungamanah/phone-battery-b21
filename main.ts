import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm at 3% because 'just checking the time' at 9:04 became 43 minutes you don't remember.";

const words = entry.trim().split(/\s+/).filter(Boolean);
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (words.length > 25) {
  throw new Error(`entry must be 25 words or fewer, got ${words.length}`);
}
if (!entry.includes("3%")) {
  throw new Error("entry must speak from a battery at 3%");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry} [${entry.length} chars, ${words.length} words]`);
