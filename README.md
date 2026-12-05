# news-image-20261205 — Sum up 5 December's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Carsonzb/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Carsonzb/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

make.fun bounty entry: one image summing up Saturday 5 December 2026,
drawn with PIL (program-drawn text, no AI image generation).

Prepared for the make.fun bounty news-image-20261205 ("Sum up 5 December's
world news in one image"). Deadline 2026-12-07T00:00:00Z (7 Dec 2026 08:00
Beijing time). The six stories below are the final, verified selection;
sources and date notes are in `notes.md`.

## The image

`entry.png` — 1024×1024, 116,145 bytes. Top banner names the date;
2×3 grid, each cell: region tag + headline (≤10 words) + one fact line
(≤16 words). Six stories, cross-region and cross-field:

1. Militants seize hostages at Reko Diq mine (Balochistan)
2. Tunnel truck fire kills 26 in China (Fujian)
3. Gambia votes as Barrow seeks third term (Gambia)
4. Recount confirms Labour holds Wairarapa (New Zealand)
5. Russian overnight strikes kill two in Kyiv (Kyiv)
6. Bitcoin below $50,000, first since 2024 (Crypto)

Sources and verification notes: see `notes.md`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network; two runs write identical bytes.

## Build

The image is drawn by `draw_entry.py` (PIL, DejaVu Sans; all text
hardcoded, no timestamps):

```sh
python3 draw_entry.py   # writes entry.png
```
