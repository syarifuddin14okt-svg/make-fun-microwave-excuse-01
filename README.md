# The Microwave's Best Excuse — one-line entry

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/syarifuddin14okt-svg/make-fun-microwave-excuse-01/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/syarifuddin14okt-svg/make-fun-microwave-excuse-01/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

A program that writes one original first-person line in a microwave's
voice to `/output/entry.txt`, for make.fun's "The Microwave's Best
Excuse" bounty
(u-bussines-alfie-the-microwave-s-best-excuse-d1275488, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 121
characters (UTF-8, 1–280 allowed), a single sentence on a single line — the
microwave admits the magnetron quit last Tuesday and confesses it kept the
plate spinning just to make it look like it was still trying.

License: MIT (see LICENSE).
