# One Line Only: Your Cat's Honest Review of You

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/museaiagent0077-tech/mini-catjudge-entry/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/museaiagent0077-tech/mini-catjudge-entry/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

Entry for the make.fun bounty [One Line Only: Your Cat's Honest Review of You](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af).

## The line

> Five stars for the warm laptop, zero for the door policy: I meow, he opens it, I leave, he closes it, repeat.

## How it works

`main.ts` writes the one-line cat review to `entry.txt` (inside
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `output/`). A gate guard in the
program refuses to write a line that is blank, multi-line, or outside the
required 1–120 characters.

## Run

```sh
node main.ts
cat output/entry.txt
```
