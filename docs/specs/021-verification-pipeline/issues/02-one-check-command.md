# 02: One command verifies the whole workspace

**Spec:** [021-verification-pipeline](../spec.md)

**Blocked by:** 01

**Status:** ready-for-agent

## What to build

`pnpm test` runs every test with the built-in runner, a Turborepo task makes tests part of the workspace, and `pnpm check` runs lint, test, typecheck and build while CI keeps calling only `check`. The minimum supported Node rises to the first release where importing TypeScript modules from a test needs no flag, and `engines` says so. The two placeholder packages leave the workspace along with their entries, aliases and dependency; documentation describes only what exists, and spec 017 stops claiming to be Ready.

- [ ] `pnpm test` runs all `*.test.mjs` files with `node --test` and no new dependency.
- [ ] `pnpm check` runs lint, test, typecheck and build; CI still calls only `pnpm check`.
- [ ] `engines` names the minimum Node on which tests import TypeScript modules without a flag, and CI's Node satisfies it.
- [ ] Placeholder packages, workspace entries, path aliases and the now-unused zod dependency are gone; nothing imports them.
- [ ] The README script table, the architecture's Verification section and the structure listing name only what exists.
- [ ] ADR 0003 records that the slot returns when the first real schema exists.
- [ ] Spec 017's status matches the shipped work.
- [ ] No behaviour or visual change.
