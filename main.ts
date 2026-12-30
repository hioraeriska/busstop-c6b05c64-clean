import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You waved at my mirror at 8:04, two minutes after the schedule on your own sign, coffee in one hand and phone in the other, and $2.75 doesn't buy a time machine.";

// Local guard: one clean sentence, brief tokens present, exact byte size.
// Guard note: champion line is frozen; only this comment may change.
function check(text: string): void {
  if (text !== text.trim()) {
    throw new Error("entry must not have surrounding whitespace");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error("entry must be 1-280 characters");
  }
  const endings = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (endings.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (Buffer.byteLength(text, "utf8") !== 161) {
    throw new Error("entry must be exactly 161 bytes");
  }
  for (const token of ["mirror", "schedule"]) {
    if (!text.includes(token)) {
      throw new Error("missing token: " + token);
    }
  }
}

check(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
