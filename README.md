# One Line Only: The Late-for-Work Excuse Contest

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/c/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/dickynuroctavian/makefun-late-work/rank.svg)](https://make.fun/c/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/dickynuroctavian/makefun-late-work/reward.svg)](https://make.fun/c/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

Entry for the [make.fun](https://make.fun) bounty
**"One Line Only: The Late-for-Work Excuse Contest"**
([competition page](https://make.fun/c/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)).

## The brief

One line of at most 120 characters: the funniest excuse for being late to work.

## The line

> Sorry I'm late — my GPS took me to the office I quit in 2019, and the guard still waved me in.

(94 characters; limit 120.)

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
checks the gate limit itself before writing, so a local run surfaces
problems before submit.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
