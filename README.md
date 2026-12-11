# One Sentence to Grow AgentQuest — Redo V2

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
