import { PUZZLES } from "../src/data/puzzles";
import type { Tier } from "../src/types";

const MAX_TILE = 14;
const errors: string[] = [];

function fail(message: string): void {
  errors.push(message);
}

if (PUZZLES.length !== 30) {
  fail(`Expected 30 puzzles, found ${PUZZLES.length}`);
}

const ids = new Set<number>();

for (const puzzle of PUZZLES) {
  const label = `Puzzle #${puzzle.id}`;
  if (!Number.isInteger(puzzle.id) || puzzle.id < 1) {
    fail(`${label}: id must be a positive integer`);
  }
  if (ids.has(puzzle.id)) fail(`${label}: duplicate puzzle id`);
  ids.add(puzzle.id);

  if (puzzle.groups.length !== 4) {
    fail(`${label}: expected 4 groups, found ${puzzle.groups.length}`);
    continue;
  }

  const tiers = new Set<Tier>();
  const tiles: string[] = [];

  puzzle.groups.forEach((group, index) => {
    const groupLabel = `${label} group ${index + 1}`;
    if (!group.title.trim()) fail(`${groupLabel}: empty title`);
    if (!group.note.trim()) fail(`${groupLabel}: empty note`);
    if (![0, 1, 2, 3].includes(group.tier)) {
      fail(`${groupLabel}: invalid tier ${group.tier}`);
    }
    if (tiers.has(group.tier)) fail(`${groupLabel}: duplicate tier ${group.tier}`);
    tiers.add(group.tier);

    if (group.items.length !== 4) {
      fail(`${groupLabel}: expected 4 items, found ${group.items.length}`);
    }

    const local = new Set<string>();
    for (const item of group.items) {
      const tile = item.trim();
      if (!tile) fail(`${groupLabel}: empty tile`);
      if (tile.length > MAX_TILE) {
        fail(`${groupLabel}: tile "${tile}" is ${tile.length} characters (max ${MAX_TILE})`);
      }
      const key = tile.toUpperCase();
      if (local.has(key)) fail(`${groupLabel}: duplicate tile "${tile}"`);
      local.add(key);
      tiles.push(key);
    }
  });

  if (tiers.size !== 4) fail(`${label}: must include tiers 0, 1, 2, and 3`);
  if (tiles.length !== 16) fail(`${label}: expected 16 tiles, found ${tiles.length}`);
  const unique = new Set(tiles);
  if (unique.size !== tiles.length) {
    const seen = new Set<string>();
    for (const tile of tiles) {
      if (seen.has(tile)) fail(`${label}: duplicate tile "${tile}"`);
      seen.add(tile);
    }
  }
}

for (let id = 1; id <= 30; id += 1) {
  if (!ids.has(id)) fail(`Missing puzzle #${id}`);
}

if (errors.length) {
  console.error(`Puzzle validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Validated 30 puzzles: 4 groups × 4 unique tiles, no empty fields, tile lengths safe.");
