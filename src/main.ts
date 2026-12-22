import "./style.css";
import { getPuzzleById, PUZZLES } from "./data/puzzles";
import {
  addDaysISO,
  archiveEntries,
  dailyPuzzleId,
  easternDateISO,
  firstAirDate,
  formatEasternLong,
  formatEasternShort,
  isPuzzleUnlocked,
} from "./daily";
import {
  createProgress,
  deselectAll,
  emojiGrid,
  shareText,
  shuffleRemaining,
  submitGuess,
  toggleSelect,
} from "./game";
import {
  hasSeenHowTo,
  loadAllProgress,
  loadProgress,
  loadStats,
  markHowToSeen,
  recordFinishedGame,
  saveProgress,
  saveStats,
  winPercent,
} from "./storage";
import type { Puzzle, PuzzleProgress, Stats, Tier } from "./types";
import { MAX_MISTAKES, TIER_META } from "./types";

type ModalName = "howto" | "stats" | "archive" | "results" | null;

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) {
  throw new Error("Missing #app root");
}
const app: HTMLDivElement = root;

const todayISO = easternDateISO();
const todayPuzzleId = dailyPuzzleId(todayISO);
const yesterdayISO = addDaysISO(todayISO, -1);

let stats: Stats = loadStats();
let currentPuzzleId = puzzleIdFromHash() ?? todayPuzzleId;
let progress = loadOrCreate(currentPuzzleId);
let modal: ModalName = hasSeenHowTo() ? null : "howto";
let toastTimer = 0;
let copyLabel = "Copy Results";
let shake = false;

function puzzleIdFromHash(): number | null {
  const match = location.hash.match(/^#\/puzzle\/(\d+)$/);
  if (!match) return null;
  const id = Number(match[1]);
  if (!getPuzzleById(id) || !isPuzzleUnlocked(id, todayISO)) return null;
  return id;
}

function loadOrCreate(puzzleId: number): PuzzleProgress {
  const puzzle = getPuzzleById(puzzleId);
  if (!puzzle) throw new Error(`Unknown puzzle ${puzzleId}`);
  return loadProgress(puzzleId) ?? createProgress(puzzle);
}

function currentPuzzle(): Puzzle {
  const puzzle = getPuzzleById(currentPuzzleId);
  if (!puzzle) throw new Error(`Unknown puzzle ${currentPuzzleId}`);
  return puzzle;
}

function persist(): void {
  saveProgress(progress);
}

function setPuzzle(puzzleId: number): void {
  if (!isPuzzleUnlocked(puzzleId, todayISO)) return;
  currentPuzzleId = puzzleId;
  progress = loadOrCreate(puzzleId);
  location.hash = `#/puzzle/${puzzleId}`;
  modal = progress.status === "playing" ? null : "results";
  render();
}

function showToast(message: string): void {
  const toast = document.querySelector<HTMLDivElement>(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1600);
}

function finishIfNeeded(): void {
  if (progress.status === "playing" || progress.statsRecorded) return;
  stats = recordFinishedGame({
    stats,
    puzzleId: progress.puzzleId,
    won: progress.status === "won",
    mistakes: progress.mistakes,
    isDaily: progress.puzzleId === todayPuzzleId,
    todayISO,
    yesterdayISO,
  });
  progress = { ...progress, statsRecorded: true };
  saveStats(stats);
  persist();
}

function openResultsSoon(): void {
  window.setTimeout(() => {
    modal = "results";
    render();
  }, 700);
}

function onSubmit(): void {
  const outcome = submitGuess(progress);
  if (outcome.kind === "incomplete") return;
  if (outcome.kind === "duplicate") {
    showToast("Already guessed!");
    return;
  }
  if (outcome.kind === "correct") {
    progress = outcome.progress;
    persist();
    if (progress.status === "won") {
      finishIfNeeded();
      render();
      openResultsSoon();
      return;
    }
    render();
    return;
  }

  progress = outcome.progress;
  persist();
  shake = true;
  render();
  window.setTimeout(() => {
    shake = false;
    const grid = document.querySelector(".grid");
    grid?.classList.remove("shake");
  }, 400);
  if (outcome.oneAway && progress.status === "playing") {
    showToast("One away...");
  }
  if (progress.status === "lost") {
    finishIfNeeded();
    render();
    openResultsSoon();
  }
}

function shareUrl(): string {
  return window.location.origin || "https://connections.ericsammons.com";
}

function shareResults(): void {
  const text = shareText(progress.puzzleId, progress.guesses, shareUrl());
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

async function copyResults(): Promise<void> {
  const text = shareText(progress.puzzleId, progress.guesses, shareUrl());
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  copyLabel = "Copied!";
  render();
  window.setTimeout(() => {
    copyLabel = "Copy Results";
    if (modal === "results") render();
  }, 1400);
}

function bannerHTML(puzzle: Puzzle, tier: Tier): string {
  const group = puzzle.groups.find((entry) => entry.tier === tier)!;
  const meta = TIER_META[tier];
  return `
    <article class="banner ${meta.className}">
      <h2>${escapeHTML(group.title)}</h2>
      <p class="items">${group.items.map(escapeHTML).join(", ")}</p>
      <p class="note">${escapeHTML(group.note)}</p>
    </article>
  `;
}

function escapeHTML(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function archiveBadge(puzzleId: number, saved: Record<number, PuzzleProgress>): string {
  const item = saved[puzzleId];
  if (!item) return "";
  if (item.status === "won") return `<span class="badge won">Solved</span>`;
  if (item.status === "lost") return `<span class="badge lost">Revealed</span>`;
  if (item.guesses.length > 0 || item.selected.length > 0) {
    return `<span class="badge progress">In progress</span>`;
  }
  return "";
}

function renderModal(): string {
  if (!modal) return "";
  const puzzle = currentPuzzle();

  if (modal === "howto") {
    return `
      <div class="overlay" data-close-overlay>
        <div class="modal howto" role="dialog" aria-labelledby="howto-title">
          <button class="modal-close" data-close aria-label="Close">×</button>
          <h2 id="howto-title">How to Play</h2>
          <p>Find four groups of four. Each puzzle hides Catholic categories, from straightforward to tricky.</p>
          <ol>
            <li>Tap four tiles, then press Submit.</li>
            <li>You may make four mistakes.</li>
            <li>Solved groups rise to the top with a short Catholic note.</li>
            <li>Watch for red herrings: a tile may look as if it belongs with another group.</li>
          </ol>
          <div class="tier-key">
            <div class="tier-gold">Gold — Straightforward</div>
            <div class="tier-green">Green — Moderate</div>
            <div class="tier-blue">Blue — Challenging</div>
            <div class="tier-purple">Purple — Tricky</div>
          </div>
          <p>A new daily puzzle appears at midnight Eastern Time. The Archive lists puzzles that have already unlocked, newest first.</p>
        </div>
      </div>
    `;
  }

  if (modal === "stats") {
    return `
      <div class="overlay" data-close-overlay>
        <div class="modal" role="dialog" aria-labelledby="stats-title">
          <button class="modal-close" data-close aria-label="Close">×</button>
          <h2 id="stats-title">Statistics</h2>
          <div class="stats-grid">
            <div class="stat"><strong>${stats.played}</strong><span>Played</span></div>
            <div class="stat"><strong>${winPercent(stats)}</strong><span>Win %</span></div>
            <div class="stat"><strong>${stats.currentStreak}</strong><span>Current Streak</span></div>
            <div class="stat"><strong>${stats.maxStreak}</strong><span>Max Streak</span></div>
            <div class="stat"><strong>${stats.perfectGames}</strong><span>Perfect Games</span></div>
          </div>
          <p>Streaks count consecutive daily wins. Perfect games are wins with no mistakes.</p>
        </div>
      </div>
    `;
  }

  if (modal === "archive") {
    const saved = loadAllProgress(PUZZLES.map((entry) => entry.id));
    const entries = archiveEntries(todayISO);
    return `
      <div class="overlay" data-close-overlay>
        <div class="modal" role="dialog" aria-labelledby="archive-title">
          <button class="modal-close" data-close aria-label="Close">×</button>
          <h2 id="archive-title">Archive</h2>
          <p>Unlocked puzzles are listed newest first. Today’s daily puzzle is marked in gold.</p>
          <div class="archive-list">
            ${entries.map((entry) => {
              return `
                <button class="archive-item ${entry.isToday ? "today" : ""}" data-open-puzzle="${entry.id}">
                  <span>
                    <strong>Puzzle #${entry.id}</strong><br />
                    <small>${formatEasternShort(entry.airDate)}${entry.isToday ? " · Today" : ""}</small>
                  </span>
                  ${entry.isToday ? `<span class="badge">Daily</span>` : ""}
                  ${archiveBadge(entry.id, saved)}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  const heading = progress.status === "won" ? "Solved" : "Revealed";
  return `
    <div class="overlay" data-close-overlay>
      <div class="modal" role="dialog" aria-labelledby="results-title">
        <button class="modal-close" data-close aria-label="Close">×</button>
        <h2 id="results-title">${heading}</h2>
        <p>Catholic Connections #${puzzle.id}</p>
        <div class="emoji-grid">${emojiGrid(progress.guesses) || "—"}</div>
        <div class="modal-actions">
          <button class="primary" data-share>Share to X</button>
          <button data-copy>${copyLabel}</button>
        </div>
      </div>
    </div>
  `;
}

function render(): void {
  const puzzle = currentPuzzle();
  const remainingMistakes = Math.max(0, MAX_MISTAKES - progress.mistakes);
  const playing = progress.status === "playing";
  const isDaily = puzzle.id === todayPuzzleId;

  app.innerHTML = `
    <div class="app">
      <header class="header">
        <div class="brand">
          <h1>Catholic Connections</h1>
          <p class="meta">Puzzle #${puzzle.id} · ${formatEasternLong(isDaily ? todayISO : firstAirDate(puzzle.id))}${isDaily ? "" : " · Archive"}</p>
        </div>
        <div class="header-actions">
          <button class="text-btn" data-open="archive">Archive</button>
          <button class="text-btn" data-open="stats">Stats</button>
          <button class="icon-btn" data-open="howto" aria-label="How to Play">?</button>
        </div>
      </header>

      <div class="mistakes" aria-live="polite">
        <span>Mistakes remaining</span>
        <div class="dots" aria-label="${remainingMistakes} mistakes remaining">
          ${Array.from({ length: MAX_MISTAKES }, (_, index) => `<span class="dot ${index >= remainingMistakes ? "spent" : ""}"></span>`).join("")}
        </div>
      </div>

      <section class="board">
        <div class="banners">
          ${progress.solvedTiers.map((tier) => bannerHTML(puzzle, tier)).join("")}
        </div>
        ${
          playing
            ? `<div class="grid ${shake ? "shake" : ""}">
                ${progress.order
                  .map(
                    (item) => `
                      <button class="tile ${progress.selected.includes(item) ? "selected" : ""}" data-tile="${escapeHTML(item)}">
                        ${escapeHTML(item)}
                      </button>
                    `,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </section>

      <div class="controls">
        <button data-shuffle ${playing ? "" : "disabled"}>Shuffle</button>
        <button class="primary" data-submit ${playing && progress.selected.length === 4 ? "" : "disabled"}>Submit</button>
        <button data-deselect ${playing && progress.selected.length > 0 ? "" : "disabled"}>Deselect All</button>
      </div>

      <footer class="footer">
        <a href="https://ericsammons.com" target="_blank" rel="noopener noreferrer">ericsammons.com</a>
      </footer>
    </div>
    <div class="toast" role="status" aria-live="polite"></div>
    ${renderModal()}
  `;

  bind();
}

function bind(): void {
  app.querySelectorAll<HTMLButtonElement>("[data-tile]").forEach((button) => {
    button.addEventListener("click", () => {
      const tile = button.dataset.tile;
      if (!tile) return;
      progress = toggleSelect(progress, tile);
      persist();
      render();
    });
  });

  app.querySelector("[data-shuffle]")?.addEventListener("click", () => {
    progress = shuffleRemaining(progress);
    persist();
    render();
  });

  app.querySelector("[data-deselect]")?.addEventListener("click", () => {
    progress = deselectAll(progress);
    persist();
    render();
  });

  app.querySelector("[data-submit]")?.addEventListener("click", onSubmit);

  app.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      modal = button.dataset.open as ModalName;
      render();
    });
  });

  app.querySelectorAll<HTMLButtonElement>("[data-open-puzzle]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.openPuzzle);
      setPuzzle(id);
    });
  });

  app.querySelector("[data-share]")?.addEventListener("click", shareResults);
  app.querySelector("[data-copy]")?.addEventListener("click", () => {
    void copyResults();
  });

  const close = () => {
    if (modal === "howto") markHowToSeen();
    modal = null;
    render();
  };

  app.querySelector("[data-close]")?.addEventListener("click", close);
  app.querySelector("[data-close-overlay]")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) close();
  });
}

window.addEventListener("hashchange", () => {
  const id = puzzleIdFromHash();
  if (!id) {
    location.hash = `#/puzzle/${todayPuzzleId}`;
    return;
  }
  if (id !== currentPuzzleId) {
    currentPuzzleId = id;
    progress = loadOrCreate(id);
    modal = progress.status === "playing" ? null : "results";
    render();
  }
});

if (!puzzleIdFromHash()) {
  location.hash = `#/puzzle/${currentPuzzleId}`;
}

if (progress.status !== "playing") {
  finishIfNeeded();
  modal = modal ?? "results";
}

render();
