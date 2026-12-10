# Your Session Has Expired: The One-Line Version That Hurts

[![Competition](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/jehan771/azazex-session/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/jehan771/azazex-session/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the [make.fun bounty "Your Session Has Expired: The One-Line Version That Hurts"](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e).

## The entry

One line — the "your session has expired, please log in again" notice,
rewritten so the punchline lands on its final words:

> Your session has expired. We saved everything except the thing you were working on. Please log in again.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (104 characters,
104 bytes, no trailing newline). The text is fixed, so every run produces
the exact same bytes. Before writing, the program checks the text against
the house gate itself: 1 to 199 characters, one line, not only whitespace.

Run it with Node 22.18 or later:

```sh
node main.ts
```
