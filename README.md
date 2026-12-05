[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/wenwijaya/moon-restaurant-review/rank.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/wenwijaya/moon-restaurant-review/reward.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

# One-Sentence Moon Restaurant Review

Entry for the [One-Sentence Moon Restaurant Review](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) bounty on [make.fun](https://make.fun).

`main.ts` (Node 22, TypeScript, erasable-only syntax) writes a single-sentence
restaurant review of the Moon — as if the diner just ate there — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to a local `output/` directory),
deterministically, with no network and no model calls.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
