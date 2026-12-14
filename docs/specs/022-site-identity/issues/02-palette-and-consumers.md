# 02: The palette has one source

**Spec:** [022-site-identity](../spec.md)

**Blocked by:** 022-01

**Status:** resolved

## What to build

A brand palette owns background, foreground, muted, dim, accent, accent-from, accent-to and border. It reaches CSS as inline custom properties on the root element, server-rendered in the first byte; the Tailwind theme keeps mapping those variables to utilities and literal colours leave the stylesheet. Both icons, the Open Graph template and its monogram take the name, monogram and palette from the site module, and the private Open Graph colour table disappears.

- [x] One palette object is the only place those values are written.
- [x] The root element carries the palette as server-rendered custom properties; utilities still resolve through the theme mapping.
- [x] No literal palette colour remains in the stylesheet, the Open Graph template or the icons.
- [x] Icons and preview images take the name, monogram, font and palette from the site module.
- [x] The stale tagline is gone from the preview images, with no other copy change.
- [x] ADR 0004 notes that the palette now has one source.
- [x] `check` is green.

## Comments

`site.palette` now owns the eight colours and `paletteCustomProperties()` maps them to kebab-case custom properties on the root `<html>` element; the built `index.html` carries them inline, and the generated CSS chunk contains none of the hex values. The stylesheet keeps only the `@theme inline` mappings (plus the new `dim`), and the private `ogColors` table is deleted: both icons, both preview routes and the manifest read `site.palette`, `site.monogram`, `site.ogFontFamily` and `site.name`. The Satori font is registered under `site.ogFontFamily` too, so changing the font reaches the icons and previews together. The home preview now shows `site.description`, so the old tagline is gone. The monogram derives from the site name. ADR 0004 notes the single source and ADR 0008 lists the new identity fields. `pnpm check` is green.
