# 01: One module says who the site is

**Spec:** [022-site-identity](../spec.md)

**Blocked by:** 021-02

**Status:** resolved

## What to build

One site module owns the identity: URL from the site URL module, name, title, description, locale, outbound links and the Open Graph font family. A metadata helper builds title, description and Open Graph/Twitter objects from those defaults, so a page states only what differs. Metadata, the manifest, robots and the sitemap read the module instead of keeping their own copy, and the stale tagline disappears from the manifest.

- [x] One module exports the identity values; the root layout, manifest, robots and sitemap keep no copy of them.
- [x] The home page inherits the site title and description verbatim; a page-level title becomes `<title> — <site name>`; Open Graph and Twitter carry the same values.
- [x] The manifest description is the site description; robots and the sitemap derive their URLs from the site URL.
- [x] The stale tagline is gone from the manifest, with no other copy change.
- [x] Tests cover home metadata, a page override and the URL used by the manifest, robots and sitemap.
- [x] `check` is green; no layout or visual change.

## Comments

Implemented shared identity and metadata, with page overrides and matching social metadata. Verified generated manifest, robots and sitemap after the production build.
