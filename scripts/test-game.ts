import { getPuzzleById } from "../src/data/puzzles";
import { archiveEntries, dailyPuzzleId, daysSinceStart, firstAirDate } from "../src/daily";
import { DAILY_START } from "../src/types";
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

assert(DAILY_START === "2026-12-17", "Launch day should be December 17, 2026");
assert(daysSinceStart("2026-12-17") === 0, "Launch day should be day 0");
assert(dailyPuzzleId("2026-12-17") === 1, "Dec 17, 2026 should be puzzle 1");
assert(dailyPuzzleId("2026-12-18") === 2, "Dec 18, 2026 should be puzzle 2");
assert(dailyPuzzleId("2026-12-22") === 6, "Dec 22, 2026 should be puzzle 6");
assert(dailyPuzzleId("2026-12-23") === 7, "Dec 23, 2026 should be puzzle 7");
assert(dailyPuzzleId("2027-01-15") === 30, "Jan 15, 2027 should be puzzle 30");
assert(dailyPuzzleId("2027-01-16") === 1, "The daily cycle should wrap to puzzle 1");
assert(firstAirDate(1) === "2026-12-17", "Puzzle #1 should air on Dec 17, 2026");
assert(firstAirDate(6) === "2026-12-22", "Puzzle #6 should air on Dec 22, 2026");
assert(firstAirDate(30) === "2027-01-15", "Puzzle #30 should air on Jan 15, 2027");

const archiveToday = archiveEntries("2026-12-22");
assert(
  archiveToday.map((entry) => entry.id).join(",") === "6,5,4,3,2,1",
  "On Dec 22, 2026 the archive should list puzzles #6 through #1, newest first",
);
assert(archiveToday[0]?.isToday === true, "Puzzle #6 should be marked as Today");
assert(
  archiveToday.every((entry) => entry.airDate <= "2026-12-22"),
  "The archive filter must exclude any puzzle dated after today",
);
assert(
  archiveToday.every((entry) => entry.id <= 6),
  "Future puzzles #7–#30 must stay hidden on Dec 22, 2026",
);
assert(
  !archiveEntries("2026-12-22").some((entry) => entry.id > 6),
  "Archive entries must strictly exclude future puzzles",
);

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
