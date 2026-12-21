# ADR 0009 — Fluid Cursor as the home page Signature moment

Status: Accepted, pending implementation

## Context

The Aurora shader in [spec 010](../specs/010-hero-signature-moment/spec.md) runs only while the Hero is visible. The selected smoke trail should follow the pointer across all home page Sections. Visitors who never move a pointer should still see the Signature moment. Drawing on every swipe would make reading on a phone trigger animation.

## Decision

Replace Aurora with one Fluid Cursor using the existing folio palette. Keep the Poster for visitors who cannot see the animation. Leave the project index and Case studies unchanged.

The visual reference is branch `prototype/fluid-cursor` at `9735248`. Desktop B — Шёлк (`/?variant=B`) sets the physics and intensity for both modes. Mobile B — Вихрь (`/?preview=B`) sets the automatic path. The preview controls belong only to the prototype.

- **Desktop.** Play one vortex on arrival. The first pointer movement immediately takes over, even during the opening pass. Follow the pointer behind content throughout the home page. After about two seconds of inactivity the smoke clears to the dark background and rendering stops. The next movement resumes drawing.
- **Mobile.** While the Hero is visible, draw a vortex, let it dissipate, pause and repeat with slight path variations. Swipes only scroll. Stop when the Hero leaves the viewport and resume when it returns.
- **Performance.** Use the browser's frame cadence without a fixed FPS cap. Keep motion timing and smoke density consistent across refresh rates. Pause in hidden tabs. On sustained performance problems, lower simulation resolution first. If performance remains poor, stop and show the Poster.
- **Accessibility and failure.** Respect reduced motion on load and when the setting changes. Show the Poster when motion is disabled, JavaScript or required graphics support is unavailable, loading fails or the graphics context is lost. Keep content and navigation usable throughout.
