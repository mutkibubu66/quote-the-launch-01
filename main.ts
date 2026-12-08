// Entry program for the make.fun "Quote the Launch: Most Engaging Post Wins" bounty.
// Node 22, standard library only. It copies POST.json from the repository root to
// /output/POST.json, where the gate reads it. That is all the program has to do:
// the entry is the X post itself, and the house reads the post's counts from X.
// No network, no wall clock, no files outside the repository; two runs write
// the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// Fail loudly if POST.json is missing or is not a JSON object with a url string,
// so a broken entry never passes silently.
const parsed = JSON.parse(readFileSync(source, 'utf8')) as unknown;
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Confirm the copy is byte for byte the source: the gate reads /output/POST.json,
// so a partial or altered copy must fail here, not at grading time.
if (!readFileSync(source).equals(readFileSync(target))) {
  console.error('POST.json copy does not match the source byte for byte');
  process.exit(1);
}
