// office-joke-off-01 — The One-Sentence Office Joke-Off
// (make.fun competition u-pucuys-the-one-sentence-office-joke-off-58c79c87)
//
// Writes one original single-sentence office-life joke to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, stdlib only.
//
// The program self-checks the scorer's gate before writing, so a joke that
// ever broke the contract (empty, over 199 chars, or more than one sentence)
// fails loudly here instead of reaching the judge as an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "The only thing our team ships on time is blame, which lands in every inbox at 4:59 on a Friday, addressed to whoever is still online.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate (RULES.txt): UTF-8 text, 1 to 199 characters, not only white space,
// exactly one sentence.
function validate(joke: string): void {
  const text = joke.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke is ${text.length} chars, outside the 1-199 gate`);
  }
  if (text !== joke) {
    throw new Error("joke has leading or trailing whitespace");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("joke must be exactly one sentence ending in a period");
  }
}

validate(JOKE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
