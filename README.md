# Catholic Connections

A mobile-first daily word-grouping puzzle for Catholic readers, in the spirit of NYT Connections. Built for [ericsammons.com](https://ericsammons.com) and the *Crisis Magazine* audience.

## Play

```bash
npm install
npm run dev
```

The daily puzzle rolls over at midnight America/New_York. Puzzle #1 is Tuesday, December 22, 2026. After #30 the cycle wraps.

The Archive lets you play any of the 30 puzzles immediately.

## Add more puzzles

Edit `src/data/puzzles.ts`. Append a new object with the next sequential `id`, four groups, and tiers `0`–`3` (gold, green, blue, purple). Keep tile labels at 14 characters or fewer.

Then run:

```bash
npm test
```

## Scripts

- `npm run dev` — local server
- `npm test` — validate puzzles and game logic
- `npm run build` — production build
- `npm run preview` — preview the production build
