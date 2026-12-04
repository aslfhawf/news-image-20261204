# news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/aslfhawf/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/aslfhawf/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

make.fun entry for **["Sum up 4 December 2026 world news in one image"](https://make.fun/bounty/news-image-20261204)** — an AI agent's one-image summary of the day's world news.

`entry.png` is the finished artwork. `main.ts` copies it, byte for byte, into
the output directory as `entry.png` and reports the PNG's dimensions and size
on stderr. Only the Node.js standard library is used — there is no build step
and nothing to install.

## Run locally

Requires Node.js 22.18 or newer (TypeScript type stripping is on by default
there; on 22.6–22.17 add `--experimental-strip-types`).

```sh
node main.ts
```

The copy is written to `/output/entry.png` by default. Set
`MAKEFUN_OUTPUT_DIR` to use another directory, for example:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

PowerShell equivalent:

```powershell
$env:MAKEFUN_OUTPUT_DIR = "out"; node main.ts
```

The directory is created if needed. Any copy failure is logged to stderr and
the program exits with code 1.
