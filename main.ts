// azazex-session — Your Session Has Expired: The One-Line Version That Hurts.
// The entry is one fixed line: the expired-session notice rewritten so the
// punchline lands on its final words.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your session has expired. We saved everything except the thing you were working on. Please log in again.";

// House gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, one line, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// Validate against the same gate the house scorer applies, then write.
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
