[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Hendr1010/typescript-prompt-formula-entry/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Hendr1010/typescript-prompt-formula-entry/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula — SHIP-ONCE

An entry for [make.fun](https://make.fun)'s "One-Shot TypeScript Prompt Formula" bounty: a compact, reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

## The formula

**SHIP-ONCE** — 990 characters, inside the 1–1000 gate. It sets the role (senior TypeScript engineer, ship complete in one pass, no TODOs, no stubs), then locks the non-negotiables: strict mode with every escape hatch named and banned (`any`, `as unknown as`, `!`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable`), typed `Result<T, AppError>` error handling, tests for every branch and error path, and a gate (`npm run build` with `tsc --noEmit`, lint, tests, zero warnings) that must never be silenced. It ends with a verification loop — re-read the diff, re-run the full gate, paste proof (commands, outputs, file list, test count) before writing SHIPPED — and two short variants, `[MINIMAL]` and `[FULL]`, so the same formula fits any project by swapping the `[APP]`, `[FEATURES]` and `[STACK]` placeholders.

## Why this shape wins the pairwise judge

The judge weighs, in order: a reusable one-shot formula, concrete constraints, a verification loop with proof, reusability, and clarity. Only two entries existed when this was built and both withhold their source, so there was no top 1–10 to study; the formula is built straight against those five criteria, closing the gaps a generic formula leaves open — named escape hatches instead of "use strict types", a typed `Result` instead of "handle errors", an exact gate command instead of "make it pass", and a proof list that names exactly what to paste before the app counts as shipped.

## How it works

`main.ts` (Node, stdlib only) checks the formula against the bounty gate (UTF-8, 1–1000 characters, not only whitespace, no trailing newline or doubled space), verifies it against the judge's five criteria, writes it to `/output/entry.txt`, then re-reads the file and re-checks it byte-for-byte.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
