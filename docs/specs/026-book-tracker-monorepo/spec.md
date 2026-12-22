# Spec 026 — Move Book Tracker to its monorepo

Status: Done

## Problem Statement

Book Tracker's frontend and API now live in one repository, `Alexei-Krivchikov/book-tracker`, with the web app deployed at `https://book-tracker-ten-swart.vercel.app`. The folio Case study still links to the two old repositories and the old demo, and describes the product as two repositories.

## Solution

Update the Book Tracker Case study so its links and copy reflect the monorepo:

- Link the single GitHub repository and the current demo.
- Add `npm workspaces` to the stack and mention the `apps/web` and `apps/api` workspaces in **Tech stack**.
- Replace the two-repository wording in **My role and technical highlights** with the monorepo wording.

## Scope and verification

Edit `apps/web/content/projects/book-tracker.mdx`. Keep the Project summary, other Case studies, historical specs and application code unchanged. Check that `pnpm check` passes and the Case study renders the new links and copy.

## Implementation tickets

- [01 — Update the Book Tracker Case study for the monorepo](issues/01-update-book-tracker-case-study.md)
