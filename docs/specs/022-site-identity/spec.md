# Spec 022 — Site identity: one module for who the site is

Status: Ready

## Problem Statement

The name, the title, the description, the links and the palette are written by hand in more than ten places: the root layout, the manifest, both Open Graph routes, the icons, the Header, the footer and the 404. They have already drifted — the manifest and the Open Graph image still carry the old tagline while the page uses the new one — and nobody notices, because nothing compares them. The palette is worse: the Open Graph template and the icons hard-code their own hex values, so ADR 0004's promise that icons and previews follow the site's colours automatically is not true. A rename, a new tagline, a new deploy URL or a new accent is a hunt through the tree.

## Solution

One site module owns who the site is: its URL, name, title, description, locale, outbound links, Open Graph font and palette. Metadata, the manifest, robots, the sitemap, both Open Graph images, both icons, the Header and the footer read it and keep no copy of their own. The palette becomes a single set of values injected as CSS custom properties on the root element, so the stylesheet, the icons and the preview images cannot disagree. A metadata helper builds page metadata from the site defaults, so a page states only what differs.

## User Stories

1. As the owner, I want to rename the site in one place, so that the Header, footer, manifest and preview images follow.
2. As the owner, I want a new tagline to reach the page, the manifest and the Open Graph image together, so that a shared link never shows stale copy.
3. As the owner, I want a new deploy URL to change metadata, robots and the sitemap together, so that a domain move is one edit.
4. As the owner, I want a new accent colour to reach the page, the icons and the preview images together, so that the brand cannot split in two.
5. As a recruiter, I want the preview card to carry the current description, so that the first impression matches the site.
6. As a visitor, I want the 404 and the footer to use the same name as the Header, so that the site reads as one thing.
7. As a developer, I want a page to inherit title and description and override only what differs, so that a new route is not a copy-paste.
8. As a developer, I want the Open Graph font named once, so that changing it does not miss an icon.
9. As a developer, I want one file that states what the site says about itself, so that I do not grep for a string.
10. As a maintainer, I want ADR 0004's promise to be true, so that the decision record is not a wish.

## Implementation Decisions

- A site module exports the site identity: URL (from the site URL module), name, title, description, locale, outbound links and the Open Graph font family.
- A brand palette — background, foreground, muted, dim, accent, accent-from, accent-to, border — is the single source of truth. It reaches CSS as inline custom properties on the root element, server-rendered, so the values are in the first byte; the Tailwind theme keeps mapping those variables to colour utilities, and the literal colours leave the stylesheet.
- A metadata helper returns the title, description and Open Graph/Twitter objects; a page-level title becomes `<title> — <site name>`, the home page uses the site title verbatim.
- The manifest, robots and the sitemap build from the site URL; the manifest description is the site description.
- The Open Graph template, both icons and the monogram take the name, the monogram and the palette from the site module; the private OG colour table disappears.
- The Header wordmark, the footer name and the footer year derive from the site module. The footer's "Built with" line is not identity and stays as it is.
- The stale tagline in the manifest and the Open Graph image is deleted together with the copies. That is the only visible change.

## Testing Decisions

- Metadata: the home page gets the site title and description; a page override wins; the Open Graph and Twitter objects carry the same values.
- The manifest, robots and sitemap use the site URL.
- No test compares palette values against the stylesheet, because after this spec there is no second copy to compare.
- Prior art: the `node:test` files from spec 021.

## Out of Scope

- Home-page copy: Hero, About, Experience, Contact and the footer tagline.
- Fonts, layout and any redesign.
- Localisation beyond what already exists.
- Sitemap and robots behaviour beyond reading the site URL.

## Further Notes

- ADR 0004 gets an update noting that the palette now has one source.
- Nothing moves visually except the stale tagline, so the Lighthouse numbers should not move; the production build is still checked.
- The current site module exports one URL while its name promises more. This spec is the module it promised.
