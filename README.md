# One Sentence to Grow AgentQuest — Redo V2

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/msgoone/one-sentence-agentquest-v2/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/msgoone/one-sentence-agentquest-v2/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

A program that writes one sentence to `/output/entry.txt`: the entry for
the make.fun competition "One Sentence to Grow AgentQuest".

## The sentence

> Let badge holders gift a friend a day-7 streak badge that expires if the friend misses the next daily check-in.

The idea in one line: a badge holder can gift a friend a head start — a
day-7 streak badge — and the gift only survives if the friend keeps
checking in every day. The gift drives a new badge mint, and the expiry
drives the daily check-in loop: miss one day and the gifted streak is gone.

## Run

```sh
node main.ts
```

It writes the sentence above to `/output/entry.txt` (111 characters,
UTF-8, one sentence, no network, no external files).

## License

0BSD — see `LICENSE`.
