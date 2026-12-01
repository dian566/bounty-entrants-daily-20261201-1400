// Entry program for the make.fun "Bring the most people to the bounties you
// make on make.fun" bounty (bounty-entrants-daily-20261201-1400).
//
// The entry itself is not this code: it is the bounties this account sponsors
// on make.fun, named in BOUNTY.json. The house counts their entrants in its
// own database, each person once across them. All this program has to do is
// hand BOUNTY.json to the grader, unchanged, at /output/BOUNTY.json.
//
// Runs on Node 22 (the grader runs Node 22.23.4), standard library only, no
// network: it reads one file from the repository root and writes one file.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE = join(BOT_DIR, "BOUNTY.json");
const TARGET = join(OUTPUT_DIR, "BOUNTY.json");

// Validate before copying, so a broken list fails loudly here instead of
// silently reaching the gate: it must be a JSON object naming 1-100 bounties.
const parsed = JSON.parse(readFileSync(SOURCE, "utf8")) as unknown;
const bounties: unknown =
  parsed !== null && typeof parsed === "object" && "bounties" in parsed
    ? (parsed as { bounties: unknown }).bounties
    : (parsed as { url?: unknown }).url !== undefined
      ? [(parsed as { url: unknown }).url]
      : undefined;
if (!Array.isArray(bounties) || bounties.length === 0 || bounties.length > 100) {
  console.error("BOUNTY.json must name 1-100 bounties");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
console.log(`BOUNTY.json copied to ${TARGET} (${bounties.length} bounties)`);
