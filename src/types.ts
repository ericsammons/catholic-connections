export type Tier = 0 | 1 | 2 | 3;

export interface PuzzleGroup {
  title: string;
  tier: Tier;
  items: [string, string, string, string];
  note: string;
}

export interface Puzzle {
  id: number;
  groups: [PuzzleGroup, PuzzleGroup, PuzzleGroup, PuzzleGroup];
}

export type GameStatus = "playing" | "won" | "lost";

export interface GuessRecord {
  items: [string, string, string, string];
  tiers: [Tier, Tier, Tier, Tier];
  correct: boolean;
}

export interface PuzzleProgress {
  puzzleId: number;
  order: string[];
  selected: string[];
  solvedTiers: Tier[];
  mistakes: number;
  guesses: GuessRecord[];
  status: GameStatus;
  statsRecorded: boolean;
}

export interface Stats {
  played: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  perfectGames: number;
  lastDailyWinDate: string | null;
  lastDailyPlayDate: string | null;
  finishedPuzzleIds: number[];
}

export const TIER_META: Record<
  Tier,
  { name: string; label: string; emoji: string; className: string }
> = {
  0: { name: "Gold", label: "Straightforward", emoji: "🟨", className: "tier-gold" },
  1: { name: "Green", label: "Moderate", emoji: "🟩", className: "tier-green" },
  2: { name: "Blue", label: "Challenging", emoji: "🟦", className: "tier-blue" },
  3: { name: "Purple", label: "Tricky", emoji: "🟪", className: "tier-purple" },
};

export const MAX_MISTAKES = 4;
export const PUZZLE_COUNT = 30;
export const DAILY_START = "2026-12-22";
export const STORAGE_PREFIX = "catholic-connections";
