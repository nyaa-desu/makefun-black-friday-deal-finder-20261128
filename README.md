# DealScope — Black Friday deals, checked by hand

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nyaa-desu/makefun-black-friday-deal-finder-20261128/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nyaa-desu/makefun-black-friday-deal-finder-20261128/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday deal finder with **29 real deals** across Best Buy, Walmart, Amazon, Target and Sephora — every price read on the store's own page (or a deals roundup naming the store and price) on 28 November 2026.

## What it does

- Search, filter by category / store / discount band, and sort by biggest discount, biggest saving or lowest price. A "Real deals only" toggle shows just the 10 deals rated a real deal.
- Every deal card shows product, store, sale price, usual price, discount %, dollars saved, an honest verdict (Real deal / Strong price / Good price / Mild discount — a 9%-off bundle is never dressed up as a great deal), and the time and place the price was checked. Six deals carry a "Lowest price yet" tag, only where a named source said so.
- A detail page per deal with the full facts and a same-product cross-store comparison (AirPods Pro 3 at three stores, Dyson V9 at two, and more).
- A "How we check" page explaining the method and the verdicts.

## Run it

No build step, no network requests at runtime — it is plain files.

```sh
node serve.ts        # serves app/ on http://localhost:8123
# or: python3 -m http.server --directory app
```

Open `app/index.html` in a browser, or the URL above.

To re-run the interaction tests and re-take the screenshots (needs the
Playwright Chromium used during development):

```sh
node ../shots.mjs
```

## Files

- `app/index.html` — page shell, controls, footer
- `app/style.css` — all styles (system fonts, CSS-only visuals)
- `app/data.js` — the 29 checked deals
- `app/filters.js` — discount maths, filtering, sorting
- `app/views.js` — card, grid, detail and methodology rendering
- `app/main.js` — routing and filter wiring
- `main.ts` — hand-in: copies `app/` + `screenshots/` to the output dir and writes `dossier.json`
- `vendor/makefun-frontend.ts` — make.fun dossier library (vendored, unchanged)
- `screenshots/` — the four handed-in renders

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
