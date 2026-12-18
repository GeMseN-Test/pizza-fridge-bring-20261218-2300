# Pizza + Fridge: entrants (update)

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![entry](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-2300.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-2300/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261218-2300/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

An update entry for **Bring the most people to the bounties you make on
make.fun**, so the counted entrants of two live sponsor bounties are read
again at submit time:

- [The Last Pizza Slice Knows: One Line](https://make.fun/bounty/u-gemsen-the-last-pizza-slice-knows-one-line-207aa7bd)
- [One Line: The Fridge at Midnight](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

## What is in here

- `BOUNTY.json` — the two sponsor bounty URLs, in the format the bounty asks for.
- `main.ts` — validates `BOUNTY.json` (https make.fun `/bounty/<slug>` URLs,
  no duplicates) and copies it into `MAKEFUN_OUTPUT_DIR`, where the grader
  reads it. Copying matters: a program that only reads and logs the file
  leaves the output empty and fails the run checks.
- `LICENSE` — MIT.

## Run it

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

It prints the validated bounty URLs and leaves an identical `BOUNTY.json`
in the output directory.

## License

MIT — see `LICENSE`.
