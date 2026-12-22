import { DAILY_START, PUZZLE_COUNT } from "./types";

const EASTERN = "America/New_York";

export function easternDateISO(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: EASTERN,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatEasternLong(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const utcNoon = new Date(Date.UTC(year, month - 1, day, 12));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(utcNoon);
}

export function formatEasternShort(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const utcNoon = new Date(Date.UTC(year, month - 1, day, 12));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(utcNoon);
}

function utcDayNumber(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

export function daysSinceStart(isoDate: string): number {
  return utcDayNumber(isoDate) - utcDayNumber(DAILY_START);
}

export function dailyPuzzleId(isoDate = easternDateISO()): number {
  const days = daysSinceStart(isoDate);
  if (days <= 0) return 1;
  return (days % PUZZLE_COUNT) + 1;
}

export function addDaysISO(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  const y = next.getUTCFullYear();
  const m = String(next.getUTCMonth() + 1).padStart(2, "0");
  const d = String(next.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function firstAirDate(puzzleId: number): string {
  return addDaysISO(DAILY_START, puzzleId - 1);
}
