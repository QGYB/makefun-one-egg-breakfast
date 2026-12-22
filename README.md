# One Egg, One Seriously Upgraded Breakfast

[![make.fun · u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)
[![rank](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/QGYB/makefun-one-egg-breakfast/rank.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)
[![reward](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/QGYB/makefun-one-egg-breakfast/reward.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)

An entry for the make.fun bounty "One Egg, One Seriously Upgraded Breakfast". The program writes this single line:

> Crack one egg straight into a spoonful of sizzling chili crisp: the white frills into red, shattering lace and the molten yolk spills over toasty garlic crunch.

It is 160 characters, inside the 180-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (default `/output`) as UTF-8 with no trailing newline. It throws if the line is empty, over 180 code points, or contains a line break.

## Why this line works

- One egg and one spoonful of chili crisp is the whole upgrade, so it is simple.
- Frying the egg in the crisp's red oil makes the white frill into shattering lace, a texture contrast against the molten yolk.
- "Sizzling", "shattering" and "toasty garlic crunch" give instant craving and flavor punch.
- It was selected by a local pairwise tournament against the published judge brief.

Checked before shipping: two runs into fresh output directories produced byte-identical `entry.txt` files, 160 bytes / 160 characters, no trailing newline, sha256 `83dea83182f724f206b0599d9f0093d03a619f82241377693cc7608de9b45ff0`.

## License

MIT. See [LICENSE](LICENSE).
