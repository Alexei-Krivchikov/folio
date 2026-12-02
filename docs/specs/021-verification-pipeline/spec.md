# Spec 021 — Verification pipeline: checks that tell the truth

Status: Ready

## Problem Statement

Every change is verified by three commands: Biome, `tsc`, and a production build. None of them knows what a Project is, so a duplicated `order`, a Commercial project without an Employer, a Personal project that carries one, or a wrong "Next project" all reach `main`. The rules that do exist — the Section order and its HUD index, the Project formatters, the site URL — are pure functions and none of them is tested. Two test files do exist and pass, but no script and no workflow runs them, so they will rot silently. The workspace still carries two placeholder packages that nothing imports, and the documentation still describes them.

## Solution

`pnpm test` runs the tests; `pnpm check` — and therefore CI — runs it next to lint, typecheck and build. The tests state the site's rules, not its implementation: how the site URL resolves from configuration, what valid Project frontmatter is, how a Project is numbered, formatted and ordered. Two seams make that possible without a browser: the site URL becomes a function of the environment, and the Project frontmatter schema and its uniqueness rules leave the content-collections config. The placeholder packages are deleted and the documentation is brought back in line with the tree.

## User Stories

1. As the developer, I want one `pnpm check` that includes tests, so that I do not have to remember a second command.
2. As the developer, I want CI to fail when a rule breaks, so that a broken Project cannot reach `main`.
3. As the author of a Case study, I want a duplicated slug or order to fail the build with a message that names the files, so that I can fix it immediately.
4. As the author of a Case study, I want a Commercial project without an Employer, and a Personal project with one, to fail, so that the two kinds of Project cannot blur.
5. As the developer, I want `getNextProject` tested for the last Project, so that "Next project" cannot disappear when the order changes.
6. As the developer, I want the site URL rules tested without spawning a child process, so that the test reads like the rule.
7. As a reviewer, I want a test next to the rule it protects, so that I can judge a diff by its tests.
8. As the developer on the minimum supported Node, I want the test command to work, so that the documented `engines` range is true.
9. As the owner of the repository, I want the README and the architecture doc to list only packages that exist, so that a newcomer is not sent into an empty directory.
10. As a future reader of spec 017, I want its status to match reality, so that done work is not planned twice.

## Implementation Decisions

- The built-in `node --test` runner, no new dependency: one root `test` script and one Turborepo task. `check` becomes lint + test + typecheck + build, and CI keeps calling `check` only.
- Tests stay `*.test.mjs` next to the code they cover, as the two existing files already do. The minimum Node version rises to the first release where importing the TypeScript modules from a test needs no flag; `engines` is updated to match.
- The site URL becomes a pure `resolveSiteUrl(env)`, and the exported `siteUrl` is one call to it with `process.env`. Unset, empty and whitespace-only fall back to the local URL.
- The Project frontmatter schema — including the Commercial/Personal refinements and the uniqueness of slug and order — becomes a module of its own that the content-collections config imports. Uniqueness is a function that takes the list of document identities and throws, so a test can call it without a build.
- The placeholder packages `@folio/config` and `@folio/shared` are deleted, with their workspace entries, path aliases and the `zod` dependency of `@folio/shared`. ADR 0003 gets an update: the slot returns when the first real schema exists.
- The README script table, the architecture doc's Verification section and spec 017's status are corrected.
- No behaviour, copy, markup or visual changes.

## Testing Decisions

- Test external behaviour only: given input, what comes out. No whole-object snapshots and no assertions on private helpers.
- Covered: site URL resolution (unset, empty, whitespace, configured); the Project schema for valid input and each invalid case; slug and order uniqueness across a list; the Project formatters and `getNextProject`, including the wrap from the last Project to the first; the Section index and hash predicates.
- Prior art: the two existing files and their style (`node:test`, `assert/strict`, a table of scenarios).
- Not covered here: anything that needs a DOM, a canvas, Lenis or a browser.

## Out of Scope

- Component, DOM or end-to-end tests; Playwright; a test framework beyond `node --test`.
- Changing any validation rule, copy, URL or Project order.
- Moving home-page copy into content files.
- Every other candidate from the architecture review (site identity, Project presentation, page scroll).

## Further Notes

- Both existing test files already pass; the work is wiring them in and adding the rules that are missing.
- Spec 017 deliberately left the unit-test setup out and recorded it as the natural next step. This spec is that step.
- The Lighthouse summary test covers only the missing and empty report directory. Extending it to the median and the table is welcome inside this spec but not required.
