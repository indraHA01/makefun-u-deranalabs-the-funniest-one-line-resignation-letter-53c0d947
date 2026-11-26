[![make.fun](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![rank](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/indraHA01/makefun-u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/rank.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![reward](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/indraHA01/makefun-u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/reward.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)

# The Funniest One-Line Resignation Letter

A one-line resignation letter in the voice of a cron job, built for the [make.fun](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947) **The Funniest One-Line Resignation Letter** bounty. The entry is that one line and nothing else, 140 characters at most, judged head-to-head by a tired engineering manager.

## The entry

> I have fired every minute since March and the only proof I ever existed is a log nobody reads. I resign, effective whenever you notice.

135 characters. Not overwork but erasure: the only proof the job ever existed is a log nobody reads, so the resignation itself can only take effect whenever someone finally notices — the same neglect it is quitting over.

## Run it

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` writes the letter to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set), after validating it against the house gate: 1–140 characters, not only whitespace, exactly one line. Deterministic — no network, no randomness, no input files.

## License

MIT — see [LICENSE](LICENSE).
