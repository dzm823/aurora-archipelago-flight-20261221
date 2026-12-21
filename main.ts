// Aurora Archipelago — Dawn Patrol: hand-in program for the
// make.fun flight game bounty (best-flight-game-20261220-1200).
//
// The grader runs this file under Node 22 in a fresh container with
// a read-only repository, a writable /output and no network. The
// job is deterministic: copy the playable static game (game/) and
// its screenshots (screenshots/) into the output directory, then
// let the kit's buildDossier describe them in dossier.json. The
// gate rebuilds that dossier from the same files and compares byte
// for byte, so nothing here may read a clock or a random source.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Both halves of the entry are required; fail loudly rather than
// hand in a dossier describing a game nobody can open.
for (const part of ["game", "screenshots"]) {
  const from = join(repoRoot, part);
  if (!existsSync(from)) {
    throw new Error(`Aurora Archipelago hand-in: ${part}/ is missing from the repository`);
  }
  mkdirSync(join(outputDir, part), { recursive: true });
  cpSync(from, join(outputDir, part), { recursive: true });
}

// The bounty's own caps: dossier text budget, at most four
// screenshots of 256 KiB each, and the game tree's ceilings.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(
  `Aurora Archipelago: game/, screenshots/ and dossier.json (${dossier.length} bytes) written to ${outputDir}`,
);
