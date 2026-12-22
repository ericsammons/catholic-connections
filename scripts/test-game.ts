import { getPuzzleById } from "../src/data/puzzles";
import { dailyPuzzleId, daysSinceStart } from "../src/daily";
import {
  createProgress,
  isDuplicateGuess,
  isOneAway,
  shareText,
  submitGuess,
  toggleSelect,
} from "../src/game";
import { emptyStats, recordFinishedGame, winPercent } from "../src/storage";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

const puzzle = getPuzzleById(1);
assert(puzzle, "Puzzle 1 should exist");

assert(daysSinceStart("2026-12-22") === 0, "Launch day should be day 0");
assert(dailyPuzzleId("2026-12-22") === 1, "Dec 22, 2026 should be puzzle 1");
assert(dailyPuzzleId("2026-12-23") === 2, "Dec 23, 2026 should be puzzle 2");
assert(dailyPuzzleId("2027-01-20") === 30, "Day 30 should be puzzle 30");
assert(dailyPuzzleId("2027-01-21") === 1, "The daily cycle should wrap to puzzle 1");

let progress = createProgress(puzzle!, () => 0.1);
assert(progress.order.length === 16, "A new game should show 16 tiles");

const gold = puzzle!.groups[0].items;
for (const item of gold) progress = toggleSelect(progress, item);
let outcome = submitGuess(progress);
assert(outcome.kind === "correct", "A true category should solve");
if (outcome.kind === "correct") progress = outcome.progress;
assert(progress.solvedTiers.includes(0), "Gold should be marked solved");

const mixed = [
  puzzle!.groups[1].items[0],
  puzzle!.groups[1].items[1],
  puzzle!.groups[1].items[2],
  puzzle!.groups[2].items[0],
];
assert(isOneAway(puzzle!, mixed, progress.solvedTiers), "Three of a kind should be one away");

progress = { ...progress, selected: mixed };
outcome = submitGuess(progress);
assert(outcome.kind === "wrong", "A mixed guess should be wrong");
if (outcome.kind === "wrong") {
  assert(outcome.oneAway, "Wrong mixed guess should report one away");
  progress = outcome.progress;
}
assert(progress.mistakes === 1, "A wrong guess costs one mistake");

progress = { ...progress, selected: mixed };
assert(isDuplicateGuess(progress, mixed), "The same four tiles should count as a duplicate");
outcome = submitGuess(progress);
assert(outcome.kind === "duplicate", "Duplicate guesses must be blocked");
assert(progress.mistakes === 1, "Duplicate guesses must not cost a mistake");

for (const group of puzzle!.groups.slice(1)) {
  progress = { ...progress, selected: [...group.items] };
  outcome = submitGuess(progress);
  assert(outcome.kind === "correct", `Should solve ${group.title}`);
  if (outcome.kind === "correct") progress = outcome.progress;
}
assert(progress.status === "won", "Solving all four groups should win");

const text = shareText(1, progress.guesses, "https://example.com/game");
assert(text.startsWith("Catholic Connections #1"), "Share text should name the puzzle");
assert(text.includes("🟨"), "Share text should include the emoji grid");
assert(text.includes("https://example.com/game"), "Share text should include the live URL");

let losing = createProgress(puzzle!, () => 0.2);
const wrongSets = [
  [puzzle!.groups[0].items[0], puzzle!.groups[1].items[0], puzzle!.groups[2].items[0], puzzle!.groups[3].items[0]],
  [puzzle!.groups[0].items[1], puzzle!.groups[1].items[1], puzzle!.groups[2].items[1], puzzle!.groups[3].items[1]],
  [puzzle!.groups[0].items[2], puzzle!.groups[1].items[2], puzzle!.groups[2].items[2], puzzle!.groups[3].items[2]],
  [puzzle!.groups[0].items[3], puzzle!.groups[1].items[3], puzzle!.groups[2].items[3], puzzle!.groups[3].items[3]],
];
for (const selected of wrongSets) {
  losing = { ...losing, selected };
  const result = submitGuess(losing);
  assert(result.kind === "wrong", "Each mixed set should be wrong");
  if (result.kind === "wrong") losing = result.progress;
}
assert(losing.status === "lost", "Four mistakes should end the game");
assert(losing.solvedTiers.length === 4, "A loss should reveal every category");

let stats = emptyStats();
stats = recordFinishedGame({
  stats,
  puzzleId: 1,
  won: true,
  mistakes: 0,
  isDaily: true,
  todayISO: "2026-12-22",
  yesterdayISO: "2026-12-21",
});
assert(stats.played === 1 && stats.wins === 1 && stats.perfectGames === 1, "A perfect daily win should update stats");
assert(stats.currentStreak === 1 && winPercent(stats) === 100, "Win percent and streak should update");
stats = recordFinishedGame({
  stats,
  puzzleId: 1,
  won: true,
  mistakes: 0,
  isDaily: true,
  todayISO: "2026-12-22",
  yesterdayISO: "2026-12-21",
});
assert(stats.played === 1, "A finished puzzle should not be counted twice");

console.log("Game logic tests passed.");
