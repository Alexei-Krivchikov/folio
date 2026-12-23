# Spec 028 — Present the Book Tracker public demo

Status: Done

## Context

The Book Tracker case study describes the signed-in app. The public release adds a Russian and English landing page and a sample shelf that visitors can explore without an account. Update the folio card and case study so a recruiter can see what the project does and try the shelf immediately. [Book Tracker PR #12](https://github.com/Alexei-Krivchikov/book-tracker/pull/12)

## Portfolio copy

### Project card

> A full-stack reading tracker for finding books and organizing a personal library. Try the sample shelf without signing in.

### About

> Book Tracker brings the books you want to read, are reading, and have finished into one personal library. In the app, you can search for a title, add it to your shelf, and set a reading status or rating.
>
> The public showcase is available in English and Russian. [Explore the demo shelf](https://book-tracker-ten-swart.vercel.app/en/demo) to browse sample books, filter by reading status, and switch between light and dark themes without creating an account.

### Tech stack

> I built the frontend with Next.js, React, TypeScript, and TanStack Query. The NestJS API stores account libraries in PostgreSQL through Prisma. Both are npm workspaces in one repository. Playwright covers the public navigation and signed-in library workflows.

### Key features

> - Public landing page and sample shelf in English and Russian
> - Shelf filters and a light or dark theme
> - Book search across Google Books and Open Library
> - Personal library with reading statuses and ratings

### My role and technical highlights

> I designed and built the frontend and API, including the public showcase and the personal library.
>
> - **Demo with no backend dependency.** The shelf uses sample data. Visitors can switch languages and keep the selected filter during navigation without an account or an API request.
> - **Search fallback.** The API starts with Google Books and uses Open Library when the primary catalog is unavailable. Playwright covers the fallback and verifies that a book saved from it remains in the library after reload.

## Links and imagery

- Set the website link to the [English landing page](https://book-tracker-ten-swart.vercel.app/en) and keep the direct demo link in the About section.
- Keep the [monorepo link](https://github.com/Alexei-Krivchikov/book-tracker).
- Use the English sample shelf in light mode as the cover. Show the English landing page in light mode and the sample shelf in dark mode in the gallery, with alt text describing each screen.

## Implementation ticket

- [01 — Update the Book Tracker project card and case study](issues/01-update-book-tracker-portfolio.md)
