import type { PuzzleProgress, Stats } from "./types";
import { STORAGE_PREFIX } from "./types";

const STATS_KEY = `${STORAGE_PREFIX}:stats`;
const HOWTO_KEY = `${STORAGE_PREFIX}:howto-seen`;

function progressKey(puzzleId: number): string {
  return `${STORAGE_PREFIX}:progress:${puzzleId}`;
}

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or quota issues should not break play.
  }
}

export function emptyStats(): Stats {
  return {
    played: 0,
    wins: 0,
    currentStreak: 0,
    maxStreak: 0,
    perfectGames: 0,
    lastDailyWinDate: null,
    lastDailyPlayDate: null,
    finishedPuzzleIds: [],
  };
}

export function loadStats(): Stats {
  const stored = readJSON<Stats>(STATS_KEY);
  if (!stored) return emptyStats();
  return { ...emptyStats(), ...stored, finishedPuzzleIds: stored.finishedPuzzleIds ?? [] };
}

export function saveStats(stats: Stats): void {
  writeJSON(STATS_KEY, stats);
}

export function loadProgress(puzzleId: number): PuzzleProgress | null {
  const stored = readJSON<PuzzleProgress>(progressKey(puzzleId));
  if (!stored || stored.puzzleId !== puzzleId) return null;
  return stored;
}

export function saveProgress(progress: PuzzleProgress): void {
  writeJSON(progressKey(progress.puzzleId), progress);
}

export function loadAllProgress(puzzleIds: number[]): Record<number, PuzzleProgress> {
  const map: Record<number, PuzzleProgress> = {};
  for (const id of puzzleIds) {
    const progress = loadProgress(id);
    if (progress) map[id] = progress;
  }
  return map;
}

export function hasSeenHowTo(): boolean {
  try {
    return localStorage.getItem(HOWTO_KEY) === "1";
  } catch {
    return false;
  }
}

export function markHowToSeen(): void {
  try {
    localStorage.setItem(HOWTO_KEY, "1");
  } catch {
    // Ignore storage failures.
  }
}

export function recordFinishedGame(options: {
  stats: Stats;
  puzzleId: number;
  won: boolean;
  mistakes: number;
  isDaily: boolean;
  todayISO: string;
  yesterdayISO: string;
}): Stats {
  const { stats, puzzleId, won, mistakes, isDaily, todayISO, yesterdayISO } = options;
  if (stats.finishedPuzzleIds.includes(puzzleId)) {
    return stats;
  }

  const next: Stats = {
    ...stats,
    played: stats.played + 1,
    wins: stats.wins + (won ? 1 : 0),
    perfectGames: stats.perfectGames + (won && mistakes === 0 ? 1 : 0),
    finishedPuzzleIds: [...stats.finishedPuzzleIds, puzzleId],
  };

  if (isDaily) {
    next.lastDailyPlayDate = todayISO;
    if (won) {
      next.currentStreak =
        stats.lastDailyWinDate === yesterdayISO ? stats.currentStreak + 1 : 1;
      next.maxStreak = Math.max(stats.maxStreak, next.currentStreak);
      next.lastDailyWinDate = todayISO;
    } else {
      next.currentStreak = 0;
    }
  }

  return next;
}

export function winPercent(stats: Stats): number {
  if (stats.played === 0) return 0;
  return Math.round((stats.wins / stats.played) * 100);
}
