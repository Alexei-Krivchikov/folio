# 02: The palette has one source

**Spec:** [022-site-identity](../spec.md)

**Blocked by:** 022-01

**Status:** ready-for-agent

## What to build

A brand palette owns background, foreground, muted, dim, accent, accent-from, accent-to and border. It reaches CSS as inline custom properties on the root element, server-rendered in the first byte; the Tailwind theme keeps mapping those variables to utilities and literal colours leave the stylesheet. Both icons, the Open Graph template and its monogram take the name, monogram and palette from the site module, and the private Open Graph colour table disappears.

- [ ] One palette object is the only place those values are written.
- [ ] The root element carries the palette as server-rendered custom properties; utilities still resolve through the theme mapping.
- [ ] No literal palette colour remains in the stylesheet, the Open Graph template or the icons.
- [ ] Icons and preview images take the name, monogram, font and palette from the site module.
- [ ] The stale tagline is gone from the preview images, with no other copy change.
- [ ] ADR 0004 notes that the palette now has one source.
- [ ] `check` is green.
