# 02: One command verifies the whole workspace

**Spec:** [021-verification-pipeline](../spec.md)

**Blocked by:** 01

**Status:** resolved

## What to build

`pnpm test` runs every test with the built-in runner, a Turborepo task makes tests part of the workspace, and `pnpm check` runs lint, test, typecheck and build while CI keeps calling only `check`. The minimum supported Node rises to the first release where importing TypeScript modules from a test needs no flag, and `engines` says so. The two placeholder packages leave the workspace along with their entries, aliases and dependency; documentation describes only what exists, and spec 017 stops claiming to be Ready.

- [x] `pnpm test` runs all `*.test.mjs` files with `node --test` and no new dependency.
- [x] `pnpm check` runs lint, test, typecheck and build; CI still calls only `pnpm check`.
- [x] `engines` names the minimum Node on which tests import TypeScript modules without a flag, and CI's Node satisfies it.
- [x] Placeholder packages, workspace entries, path aliases and the now-unused zod dependency are gone; nothing imports them.
- [x] The README script table, the architecture's Verification section and the structure listing name only what exists.
- [x] ADR 0003 records that the slot returns when the first real schema exists.
- [x] Spec 017's status matches the shipped work.
- [x] No behaviour or visual change.

## Comments

`pnpm test` runs the workspace through the Turbo `test` task; `scripts/lighthouse-summary.test.mjs` sits outside every package, so the root script names that file directly. CI pins Node 22.18.0, the `engines` minimum.
