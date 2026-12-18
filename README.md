# Tidebound — win a clash and your suit floods +3 for the next one, for BOTH sides · 4 suits, 28-card deck, 3 duels

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/faishalhamdani11/makefun-20261218-card/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/faishalhamdani11/makefun-20261218-card/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

A complete, original card game that plays offline in a desktop browser.
Every clash you win floods your lead suit: that suit fights at **+3** in the
next clash — for you *and* for your opponent. Win with a suit they lack, or
feed their next hand. That one causal rule makes every hand a decision.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network, no build step.

1. **Read the intent** — the foe's clash cards are telegraphed face-up (red ring).
2. **Play 1–2 cards** costing at most 4 energy. Same suit = SURGE +2,
   same value = ECHO +2. Mouse, or keys 1–6, then Enter / CLASH!
3. **Mind the flood** — the winner's lead suit gets +3 next clash, both sides.
   Suit powers fire on a win: EMBER burn +2, TIDE mend 3, THORN snag a card,
   STAR draw 1.

Beat 3 duelists (Pip the Ferryman 14 ♥, Captain Sable 16 ♥, The Drowned King
20 ♥) with a six-card hand, drafting 1 of 3 tide-champions into your 28-card
deck between duels. Damage is half the clash margin, rounded up.

## Layout

- `game/index.html` + `game/src/` — the game, one system per file:
  `cards.js` (4 suits, 28-card deck), `tide-system.js` (flood arithmetic),
  `opponent-ai.js` (telegraphed intents), `render-table.js`, `animations.js`,
  `game-state.js` (duels, draft, win/loss), `table.css`.
- `screenshots/` — 4 real renders: mid-duel flood decision (cover), title,
  win, loss. Reproduce with `game/index.html?shot=cover|title|win|loss`.
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`.

MIT licensed. Original idea, names, art (inline SVG) and code.
