import { allTiles, getPuzzleById } from "./data/puzzles";
import type {
  GameStatus,
  GuessRecord,
  Puzzle,
  PuzzleGroup,
  PuzzleProgress,
  Tier,
} from "./types";
import { MAX_MISTAKES } from "./types";

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function normalizeGuess(items: string[]): string {
  return [...items].map((item) => item.toUpperCase()).sort().join("|");
}

export function groupForItem(puzzle: Puzzle, item: string): PuzzleGroup {
  const group = puzzle.groups.find((entry) => entry.items.includes(item));
  if (!group) {
    throw new Error(`Unknown tile ${item} in puzzle ${puzzle.id}`);
  }
  return group;
}

export function remainingTiles(puzzle: Puzzle, solvedTiers: Tier[]): string[] {
  return puzzle.groups
    .filter((group) => !solvedTiers.includes(group.tier))
    .flatMap((group) => group.items);
}

export function createProgress(puzzle: Puzzle, random = Math.random): PuzzleProgress {
  return {
    puzzleId: puzzle.id,
    order: shuffle(allTiles(puzzle), random),
    selected: [],
    solvedTiers: [],
    mistakes: 0,
    guesses: [],
    status: "playing",
    statsRecorded: false,
  };
}

export function isDuplicateGuess(progress: PuzzleProgress, items: string[]): boolean {
  const key = normalizeGuess(items);
  return progress.guesses.some((guess) => normalizeGuess(guess.items) === key);
}

export function isOneAway(puzzle: Puzzle, items: string[], solvedTiers: Tier[]): boolean {
  const counts = new Map<Tier, number>();
  for (const item of items) {
    const tier = groupForItem(puzzle, item).tier;
    if (solvedTiers.includes(tier)) continue;
    counts.set(tier, (counts.get(tier) ?? 0) + 1);
  }
  return [...counts.values()].some((count) => count === 3);
}

export type SubmitOutcome =
  | { kind: "incomplete" }
  | { kind: "duplicate" }
  | { kind: "correct"; group: PuzzleGroup; progress: PuzzleProgress }
  | { kind: "wrong"; oneAway: boolean; progress: PuzzleProgress };

export function submitGuess(progress: PuzzleProgress): SubmitOutcome {
  const puzzle = getPuzzleById(progress.puzzleId);
  if (!puzzle) throw new Error(`Missing puzzle ${progress.puzzleId}`);
  if (progress.status !== "playing" || progress.selected.length !== 4) {
    return { kind: "incomplete" };
  }

  const selected = [...progress.selected] as [string, string, string, string];
  if (isDuplicateGuess(progress, selected)) {
    return { kind: "duplicate" };
  }

  const tiers = selected.map((item) => groupForItem(puzzle, item).tier) as [
    Tier,
    Tier,
    Tier,
    Tier,
  ];
  const firstTier = tiers[0];
  const correct = tiers.every((tier) => tier === firstTier);
  const guess: GuessRecord = { items: selected, tiers, correct };

  if (correct) {
    const group = puzzle.groups.find((entry) => entry.tier === firstTier)!;
    const solvedTiers = [...progress.solvedTiers, firstTier];
    const status: GameStatus = solvedTiers.length === 4 ? "won" : "playing";
    const next: PuzzleProgress = {
      ...progress,
      selected: [],
      solvedTiers,
      guesses: [...progress.guesses, guess],
      order: progress.order.filter((item) => !group.items.includes(item)),
      status,
    };
    return { kind: "correct", group, progress: next };
  }

  const mistakes = progress.mistakes + 1;
  const lost = mistakes >= MAX_MISTAKES;
  const next: PuzzleProgress = {
    ...progress,
    selected: lost ? [] : progress.selected,
    mistakes,
    guesses: [...progress.guesses, guess],
    status: lost ? "lost" : "playing",
    order: lost ? [] : progress.order,
    solvedTiers: lost
      ? [
          ...progress.solvedTiers,
          ...([0, 1, 2, 3] as Tier[]).filter((tier) => !progress.solvedTiers.includes(tier)),
        ]
      : progress.solvedTiers,
  };

  return {
    kind: "wrong",
    oneAway: isOneAway(puzzle, selected, progress.solvedTiers),
    progress: next,
  };
}

export function toggleSelect(progress: PuzzleProgress, item: string): PuzzleProgress {
  if (progress.status !== "playing") return progress;
  if (!progress.order.includes(item)) return progress;
  if (progress.selected.includes(item)) {
    return { ...progress, selected: progress.selected.filter((tile) => tile !== item) };
  }
  if (progress.selected.length >= 4) return progress;
  return { ...progress, selected: [...progress.selected, item] };
}

export function deselectAll(progress: PuzzleProgress): PuzzleProgress {
  return { ...progress, selected: [] };
}

export function shuffleRemaining(progress: PuzzleProgress, random = Math.random): PuzzleProgress {
  return { ...progress, order: shuffle(progress.order, random) };
}

export function emojiGrid(guesses: GuessRecord[]): string {
  return guesses.map((guess) => guess.tiers.map((tier) => ["🟨", "🟩", "🟦", "🟪"][tier]).join("")).join("\n");
}

export function shareText(puzzleId: number, guesses: GuessRecord[], url: string): string {
  return `Catholic Connections #${puzzleId}\n${emojiGrid(guesses)}\n${url}`;
}
