// office-joke-off-01 — The One-Sentence Office Joke-Off
// (make.fun competition u-pucuys-the-one-sentence-office-joke-off-58c79c87)
//
// Writes one original single-sentence office-life joke to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "The only thing our team ships on time is blame, which lands in every inbox at 4:59 on a Friday, addressed to whoever is still online.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
