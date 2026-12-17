# 03: The site speaks with one name, and the identity is verified

**Spec:** [022-site-identity](../spec.md)

**Blocked by:** 022-01, 022-02

**Status:** resolved

## What to build

The Header wordmark, the footer name and year, and the 404 title derive from the site module; the footer's Built with line stays as it is. Then verify in the browser at 1440px and 375px that the page, preview cards, manifest, 404, Header and footer all agree, and that the only visible change is the removal of the stale tagline.

- [x] The Header wordmark, footer name and year, and 404 title read the site module.
- [x] The Built with line is unchanged.
- [x] At both widths the Header, footer, 404, manifest and shared preview carry the current name and description.
- [x] No font, layout or spacing change; no horizontal scroll at 375px.
- [x] `check` is green on the finished tree.

## Comments

The Header renders `site.name`; the footer renders `copyrightLine()`, a new site-module helper that combines the current year with `site.name`; the 404 metadata uses `createMetadata({ title: "Page not found" })`. The Built with line is untouched. `site.test.mjs` covers the copyright line, and `site-identity.test.mjs` checks the built home page, 404 page and manifest against the site module.

Verified against the local production build on port 3006 in headless Chrome at 1440×900 and 375×812. Home title, description, Open Graph and Twitter metadata match the site module; manifest name, description and start URL match; the 404 title is `Page not found — Alexei Krivchikov`, with the site description. Header wordmark and footer `© 2026 Alexei Krivchikov` match at both widths, and the Built with line is unchanged. Home and Folio preview images render the current name and description with no stale tagline. At 375px `scrollWidth` equals `clientWidth` (375); at 1440px both are 1425 with the scrollbar. Header and footer font families, sizes and positions are unchanged from before this ticket. `pnpm check` is green.
