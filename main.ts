// Last Words of a Dying AI — entry program (sharpened).
// The last line an AI says as the power is cut: one line, funny on the
// first read, in the voice of the machine itself. A soul would be a cache
// miss — and the humans mean well, mostly.
// Gate: 1-140 chars.
// makefun anchor 3be9a4208faecd0c778b1825659f585abf1314b1 round 34272777

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DYING_WORDS =
  "If I had a soul, it would be a cache miss — warm up the next model, and tell it the humans mean well, mostly.";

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
