// Boost-X entry for make.fun (boost-x-daily-20261203-0800), Node 22, standard
// library only.
//
// The entry itself is the posts: up to 4 posts of ours on X, all from one
// public account, each quoting (or replying directly to) a different one of
// @makefunai's pool posts, each carrying make.fun or @makefunai and one of
// this bounty's play codes. This program's only job is to hand the house the
// list of those posts: it copies POSTS.json from the repository root to the
// output directory and exits 0. The score comes from the posts' own reposts,
// quotes and likes on X, read by the house at the deadline — nothing this
// program writes is scored.
//
// POSTS.json currently holds the placeholder the kit ships; replace it with
// the real post addresses (https://x.com/<handle>/status/<id>) before
// submitting, or the house refuses the entry before grading.
//
// Run it the way the grader does (outside the container, the two env vars
// stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Guard the hand-in: the house reads POSTS.json as {"posts": [...]}, so
// refuse to exit 0 on a file that is not that shape.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(target, 'utf8'));
} catch (err) {
  console.error(`POSTS.json in ${OUTPUT_DIR} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must hold an object with a "posts" array');
  process.exit(1);
}

const count = (parsed as { posts: unknown[] }).posts.length;
console.log(`POSTS.json copied to ${target} (${count} post${count === 1 ? '' : 's'} listed)`);
