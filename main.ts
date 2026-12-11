// One Sentence to Grow AgentQuest — redo-v2
// Writes a single growth pitch sentence to /output/entry.txt.
// The pitch: a giftable day-7 streak badge that expires unless the
// friend keeps checking in, so the gift itself drives daily check-ins.

const SENTENCE =
  "Let badge holders gift a friend a day-7 streak badge that expires if the friend misses the next daily check-in.";

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, SENTENCE, "utf8");
