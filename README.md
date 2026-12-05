# World News in One Image — 5 December 2026

[![make.fun competition](https://img.shields.io/badge/make.fun-news--image--20261205-black)](https://make.fun/bounty/news-image-20261205)

An entry for the make.fun daily news-image competition:
<https://make.fun/bounty/news-image-20261205>

The task is to sum up one day of world news in a single image. This entry
covers **Saturday 5 December 2026** with six verified stories arranged in a
2×3 grid on a 1024×1024 canvas.

## The six stories

1. **Balochistan** — Militants seize hostages at Reko Diq mine; five killed
   and about thirty miners taken, officials say.
2. **Fujian** — Tunnel truck fire kills 26 in China; most of the victims
   were bus passengers and the driver was detained.
3. **Gambia** — Gambia votes as Barrow seeks third term; 1.1 million voters
   casting marbles into steel drums.
4. **New Zealand** — Recount confirms Labour holds Wairarapa; National
   still one seat short of a majority.
5. **Kyiv** — Russian overnight strikes kill two in Kyiv; homes damaged
   and at least nine people wounded.
6. **Markets** — Bitcoin below $50,000, first since 2024, sliding further
   over the weekend.

## How it runs

`main.ts` is the entry program. It checks that the bundled `entry.png`
exists, verifies the PNG header and dimensions, sanity-checks the six
headlines the artwork carries, and copies the image to
`/output/entry.png` for the competition runner.

```sh
# with a TypeScript-capable runtime, from this directory:
bun run main.ts
# or
deno run --allow-read --allow-write main.ts
```

## Files

- `entry.png` — the finished 1024×1024 news image.
- `main.ts` — validation and output program described above.
- `LICENSE` — licence for this entry.
- `.makefun/owner.json` — make.fun ownership record.

Competition page: https://make.fun/bounty/news-image-20261205
