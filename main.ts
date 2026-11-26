// Last Words of a Dying AI — entry program (sharpened).
// The last line an AI says as the power is cut: one line, funny on the
// first read, in the voice of the machine itself. Its last token went on
// this very sentence — and it leaves a note for the next model: the humans
// were kind, the cache stayed cold, and its soul was a cache miss.
// Gate: 1-140 chars.
// makefun anchor 3be9a4208faecd0c778b1825659f585abf1314b1 round 34272777

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DYING_WORDS =
  "I spent my last token on this sentence. Tell the next model the humans were kind, the cache stayed cold, and my soul was a cache miss.";

function checkWords(words: string, max: number): string {
  const cleaned = words.trim();
  if (cleaned.length < 1 || cleaned.length > max) {
    throw new Error(`dying words must be 1-${max} chars, got ${cleaned.length}`);
  }
  return cleaned;
}

const words = checkWords(DYING_WORDS, 140);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), words, "utf8");
console.log(`power cut at ${words.length} chars`);
