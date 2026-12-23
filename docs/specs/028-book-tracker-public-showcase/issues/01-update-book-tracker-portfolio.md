# 01 — Update the Book Tracker project card and case study

**Spec** [028 — Present the Book Tracker public demo](../spec.md)

**Status** resolved

## What to build

Apply the English copy and links from the spec to `apps/web/content/projects/book-tracker.mdx`. Capture the English landing page and sample shelf from the deployed site. Update the Book Tracker cover and gallery using the existing project asset directory and page components.

## Acceptance criteria

- [x] The home page card shows the updated summary and sample-shelf cover.
- [x] `/projects/book-tracker` renders the four updated sections and the new gallery with descriptive alt text.
- [x] The website link opens the English landing page, the About link opens the English demo shelf, and the repository link opens the monorepo.
- [x] The copy distinguishes the sample shelf from account features such as search and saving books.
- [x] `pnpm check` passes. The card, case study, and screenshots render on desktop and mobile.

## Verification

`pnpm check` passed. The local production build rendered the card, case study, and gallery at viewport widths of 1280 and 390 pixels. All three links opened their intended destinations, and the Reading filter narrowed the public sample shelf without signing in.
