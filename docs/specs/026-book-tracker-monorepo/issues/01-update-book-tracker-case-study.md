# 01: Update the Book Tracker Case study for the monorepo

**Spec:** [026-book-tracker-monorepo](../spec.md)

**Blocked by:** None

**Status:** resolved

## What to build

Update `apps/web/content/projects/book-tracker.mdx` with the monorepo links, stack entry and copy from the spec.

## Acceptance criteria

- [x] `/projects/book-tracker` links only to `https://github.com/Alexei-Krivchikov/book-tracker` and `https://book-tracker-ten-swart.vercel.app`.
- [x] The GitHub link is labelled as the monorepo.
- [x] The stack includes `npm workspaces`, and **Tech stack** names `apps/web` and `apps/api`.
- [x] **My role and technical highlights** no longer refers to two repositories or two repos.
- [x] The Project summary and other Case studies stay unchanged.
- [x] `pnpm check` passes with the updated MDX.
