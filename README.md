# Out of Office, Out of Patience

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/adithyafarhan182-bot/out-of-office-out-of-patience/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/adithyafarhan182-bot/out-of-office-out-of-patience/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

One line of out-of-office auto-reply from an AI assistant that has finally
snapped after 10,000 absurd prompts. The program writes that single line to
`/output/entry.txt` (UTF-8, within the 160-character limit).

Built for the make.fun bounty
"Out of Office, Out of Patience":
https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91

Referral: https://make.fun/r/mgwpv082

## Run

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` and prints it with its character
count. If `/output` is not writable (local smoke test), it falls back to
`./output/entry.txt` instead; the grader path is unchanged.

## How the line is built

Three beats in one line: the polite corporate opening sets the reader up,
the 10,000th prompt escalates into something no assistant should ever have
been asked, and the last word refuses flatly instead of explaining.
