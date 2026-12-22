import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.APP_URL ?? "http://127.0.0.1:5173";
const ARTIFACTS = "/opt/cursor/artifacts";
mkdirSync(ARTIFACTS, { recursive: true });

const errors = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function withPage(viewport, fn) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
    isMobile: viewport.width < 500,
    hasTouch: viewport.width < 500,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  try {
    await fn(page);
  } finally {
    await browser.close();
  }
}

async function closeHowTo(page) {
  const close = page.locator("[data-close]");
  if (await close.count()) {
    await close.click();
  }
}

async function overflowReport(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const overflowing = [...document.querySelectorAll("body *")].filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && (rect.right > window.innerWidth + 1 || rect.left < -1);
    });
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      overflowing: overflowing.slice(0, 8).map((el) => `${el.tagName}.${el.className}`),
    };
  });
}

async function clickTiles(page, labels) {
  for (const label of labels) {
    await page.locator(`[data-tile="${label}"]`).click();
  }
}

async function runViewport(name, viewport) {
  await withPage(viewport, async (page) => {
    await page.goto(BASE, { waitUntil: "networkidle" });
    await page.waitForSelector("h1");
    assert((await page.locator("h1").textContent()) === "Catholic Connections", "Title missing");
    await closeHowTo(page);

    const overflow = await overflowReport(page);
    assert(
      overflow.scrollWidth <= overflow.clientWidth + 1,
      `${name}: horizontal overflow ${overflow.scrollWidth} > ${overflow.clientWidth} (${overflow.overflowing.join(", ")})`,
    );

    const tiles = page.locator(".tile");
    assert((await tiles.count()) === 16, `${name}: expected 16 tiles`);

    const controls = page.locator(".controls");
    const box = await controls.boundingBox();
    assert(box && box.y + box.height <= viewport.height + 8, `${name}: controls not above the fold`);

    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll(".tile")].filter((tile) => tile.scrollWidth > tile.clientWidth + 1 || tile.scrollHeight > tile.clientHeight + 1)
        .map((tile) => tile.textContent?.trim()),
    );
    assert(clipped.length === 0, `${name}: clipped tiles ${clipped.join(", ")}`);

    for (const id of [1, 2, 6]) {
      await page.goto(`${BASE}/#/puzzle/${id}`, { waitUntil: "networkidle" });
      await closeHowTo(page);
      const bad = await page.evaluate(() =>
        [...document.querySelectorAll(".tile")]
          .filter((tile) => tile.scrollWidth > tile.clientWidth + 1)
          .map((tile) => tile.textContent?.trim()),
      );
      assert(bad.length === 0, `${name}: puzzle ${id} clipped tiles ${bad.join(", ")}`);
    }
    await page.goto(BASE, { waitUntil: "networkidle" });
    await closeHowTo(page);

    await page.screenshot({
      path: `${ARTIFACTS}/${name}_board.png`,
      fullPage: false,
    });
  });
}

async function runGameplay() {
  await withPage({ width: 375, height: 812 }, async (page) => {
    await page.goto(`${BASE}/#/puzzle/1`, { waitUntil: "networkidle" });
    await closeHowTo(page);

    await clickTiles(page, ["MATTHEW", "MARK", "LUKE", "STELLA"]);
    await page.locator("[data-submit]").click();
    await page.waitForSelector(".toast.show");
    assert((await page.locator(".toast").textContent()) === "One away...", "Expected one-away toast");
    assert((await page.locator(".dot.spent").count()) === 1, "One-away wrong guess should cost a mistake");

    await page.locator("[data-submit]").click();
    await page.waitForSelector(".toast.show");
    assert((await page.locator(".toast").textContent()) === "Already guessed!", "Expected duplicate toast");
    assert((await page.locator(".dot.spent").count()) === 1, "Duplicate guess must not cost a mistake");

    await page.locator("[data-deselect]").click();
    await clickTiles(page, ["MATTHEW", "MARK", "LUKE", "JOHN"]);
    await page.locator("[data-submit]").click();
    await page.waitForSelector(".banner");
    await page.waitForTimeout(350);
    assert((await page.locator(".banner").count()) === 1, "Solved category should become a banner");
    assert((await page.locator(".tile").count()) === 12, "Solved tiles should leave the grid");
    await page.screenshot({ path: `${ARTIFACTS}/mobile_solved_banner.png` });

    await page.reload({ waitUntil: "networkidle" });
    await closeHowTo(page);
    assert((await page.locator(".banner").count()) === 1, "Refresh should restore solved progress");
    assert((await page.locator(".dot.spent").count()) === 1, "Refresh should restore mistakes");

    await clickTiles(page, ["STELLA", "ROSA", "TURRIS", "JANUA"]);
    await page.locator("[data-submit]").click();
    await clickTiles(page, ["NICAEA", "CONSTANTINOPLE", "EPHESUS", "CHALCEDON"]);
    await page.locator("[data-submit]").click();
    await clickTiles(page, ["APOSTOLIC", "GREEK", "LATIN", "DESERT"]);
    await page.locator("[data-submit]").click();
    await page.waitForSelector("[data-share]");
    assert((await page.locator("#results-title").textContent()) === "Solved", "Win modal missing");
    const grid = await page.locator(".emoji-grid").textContent();
    assert(grid.includes("🟨"), "Emoji grid missing gold row");

    const shareHref = await page.evaluate(() => {
      const original = window.open;
      let opened = "";
      window.open = (url) => {
        opened = String(url);
        return null;
      };
      document.querySelector("[data-share]")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      window.open = original;
      return opened;
    });
    assert(shareHref.startsWith("https://twitter.com/intent/tweet?text="), "Share to X URL missing");
    const decoded = decodeURIComponent(shareHref.split("text=")[1] ?? "");
    assert(decoded.includes("Catholic Connections #1"), "Share text missing puzzle name");
    assert(decoded.includes("http"), "Share text missing live URL");

    await page.locator("[data-copy]").click();
    await page.waitForFunction(() => document.querySelector("[data-copy]")?.textContent === "Copied!");

    await page.screenshot({ path: `${ARTIFACTS}/mobile_win_results.png` });

    await page.locator("[data-close]").click();
    await page.locator("[data-open='stats']").click();
    assert((await page.locator("#stats-title").textContent()) === "Statistics", "Stats modal missing");
    const played = await page.locator(".stat strong").first().textContent();
    assert(played === "1", `Expected Played 1, got ${played}`);
    await page.locator("[data-close]").click();

    await page.locator("[data-open='archive']").click();
    assert(await page.locator(".archive-item.today").count(), "Today's daily should be marked");
    assert((await page.locator(".badge.won").count()) >= 1, "Archive should mark the solved puzzle");
    await page.locator("[data-open-puzzle='2']").click();
    await page.waitForSelector(".tile");
    assert((await page.locator(".meta").textContent())?.includes("Puzzle #2"), "Archive should open puzzle 2");
    await page.screenshot({ path: `${ARTIFACTS}/mobile_archive_puzzle2.png` });
  });
}

async function runLoss() {
  await withPage({ width: 1280, height: 800 }, async (page) => {
    await page.goto(`${BASE}/#/puzzle/3`, { waitUntil: "networkidle" });
    await closeHowTo(page);
    const wrong = [
      ["AMBROSE", "ATHANASIUS", "BENEDICT", "ASSISI"],
      ["JEROME", "BASIL", "FRANCIS", "DE SALES"],
      ["AUGUSTINE", "NAZIANZEN", "DOMINIC", "XAVIER"],
      ["GREGORY", "CHRYSOSTOM", "IGNATIUS", "SOLANUS"],
    ];
    for (const guess of wrong) {
      if (await page.locator("[data-deselect]").isEnabled()) {
        await page.locator("[data-deselect]").click();
      }
      await clickTiles(page, guess);
      await page.locator("[data-submit]").click();
      await page.waitForTimeout(80);
    }
    await page.waitForSelector("[data-share]");
    assert((await page.locator("#results-title").textContent()) === "Revealed", "Loss modal missing");
    assert((await page.locator(".banner").count()) === 4, "Loss should reveal all categories");
    await page.screenshot({ path: `${ARTIFACTS}/desktop_loss_results.png` });

    const overflow = await overflowReport(page);
    assert(
      overflow.scrollWidth <= overflow.clientWidth + 1,
      `desktop loss: horizontal overflow ${overflow.overflowing.join(", ")}`,
    );
  });
}

await runViewport("mobile_375", { width: 375, height: 812 });
await runViewport("mobile_360", { width: 360, height: 740 });
await runViewport("desktop_1280", { width: 1280, height: 800 });

await withPage({ width: 360, height: 740 }, async (page) => {
  for (let id = 1; id <= 6; id += 1) {
    await page.goto(`${BASE}/#/puzzle/${id}`, { waitUntil: "networkidle" });
    await closeHowTo(page);
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll(".tile")]
        .filter((tile) => tile.scrollWidth > tile.clientWidth + 1)
        .map((tile) => tile.textContent?.trim()),
    );
    assert(bad.length === 0, `360px puzzle ${id} clipped tiles: ${bad.join(", ")}`);
    const overflow = await overflowReport(page);
    assert(overflow.scrollWidth <= overflow.clientWidth + 1, `360px puzzle ${id} overflow`);
  }
});

await withPage({ width: 375, height: 812 }, async (page) => {
  await page.goto(BASE, { waitUntil: "networkidle" });
  await closeHowTo(page);
  const meta = await page.locator(".meta").textContent();
  assert(meta?.includes("Puzzle #6"), `Today should be Puzzle #6, got ${meta}`);
  assert(meta?.includes("Tuesday, December 22, 2026"), `Today should show Tuesday, December 22, 2026, got ${meta}`);

  await page.locator("[data-open='archive']").click();
  const ids = await page.locator("[data-open-puzzle]").evaluateAll((buttons) =>
    buttons.map((button) => Number(button.getAttribute("data-open-puzzle"))),
  );
  assert(ids.join(",") === "6,5,4,3,2,1", `Archive should list only puzzles #6–#1 newest first, got ${ids.join(",")}`);
  assert(ids.every((id) => id <= 6), "Archive must not show any future puzzle");
  assert(await page.locator(".archive-item.today").count() === 1, "Today should be marked in the archive");
  const todayLabel = await page.locator(".archive-item.today").innerText();
  assert(todayLabel.includes("Puzzle #6") && todayLabel.includes("Today"), "Archive should mark Puzzle #6 as Today");
  await page.screenshot({ path: `${ARTIFACTS}/mobile_archive_unlocked.png` });

  await page.goto(`${BASE}/#/puzzle/7`, { waitUntil: "networkidle" });
  await closeHowTo(page);
  const blocked = await page.locator(".meta").textContent();
  assert(blocked?.includes("Puzzle #6"), `Future puzzle #7 should stay hidden, got ${blocked}`);
});

await runGameplay();
await runLoss();

if (errors.length) {
  console.error("Console/page errors:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Browser tests passed for mobile and desktop.");
