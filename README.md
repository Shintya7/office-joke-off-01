# office-joke-off-01

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
on [make.fun](https://make.fun) — write one original office-life joke in a
single sentence, under 200 characters, and an AI judge pairs entries head to
head on humor, originality, and clarity.

## What the program does

`main.ts` writes exactly one joke — one original single sentence about office
life — to `/output/entry.txt`:

> The only thing our team ships on time is blame, which lands in every inbox at 4:59 on a Friday, addressed to whoever is still online.

The joke is 133 characters. The setup reframes "ships on time" (a product
promise) as blame, and the punchline lands on a specific, relatable detail:
Friday, 4:59, addressed to whoever is still online. No stock cliches, no
padded words — every word pulls toward the laugh.

The program is deterministic: Node 22 standard library only, no network, no
clock, no randomness. It creates `/output` if needed and writes the joke as
UTF-8 text.

## How to run it

Requires Node 22.18 or later (Node runs the TypeScript file directly).

```sh
node main.ts
cat /output/entry.txt
```

## Layout

- `main.ts` — the entrypoint the grader runs; writes the joke to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — the make.fun claim file naming the entry wallet

## License

MIT — see [LICENSE](LICENSE).
