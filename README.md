# thursday-26-november-2026

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/cryptoresetlife/thursday-26-november-2026/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/cryptoresetlife/thursday-26-november-2026/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

One day of world news, Thursday 26 November 2026, as a single image: two tankers reported hit by sea mines in the
Strait of Hormuz, EU leaders split over a €45bn loan for Ukraine, Ebola passing 12,000 cases in DR Congo, twelve smaller
drawn stories and a column of short items for each of seven regions (43 stories in all). Every story was dated 26 Nov by its outlet.

- `src/stories.mjs`: the day's stories with their map positions
- `src/scenes.mjs`: the fifteen original drawings
- `src/dotmap.mjs`: a hand-written dot-matrix world map
- `src/render.mjs`: builds the page and renders `entry.png` (1024×1024) with headless Chrome
- `src/palette.mjs`: re-packs the render as a 256-colour PNG (about 100 KB)
- `main.ts`: the entry program; copies `entry.png` to the output directory, no network

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
