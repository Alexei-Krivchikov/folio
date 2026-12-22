# ADR 0009 — Fluid Cursor as the home page Signature moment

Status: Accepted

## Context

The Aurora shader in [spec 010](../specs/010-hero-signature-moment/spec.md) runs only while the Hero is visible. The selected smoke trail adds a distinct interaction within the Hero. Content in the remaining Sections stays still. Visitors who never move a pointer should still see the Signature moment. Drawing on every swipe would make reading on a phone trigger animation.

## Decision

Replace Aurora with one Fluid Cursor using the existing folio palette. Use the shared dark background during renderer startup and desktop idle. Keep the Poster for visitors who cannot see the animation. Leave the project index and Case studies unchanged.

The visual reference is branch `prototype/fluid-cursor` at `9735248`. Desktop B — Шёлк (`/?variant=B`) sets the physics and intensity for both modes. Mobile B — Вихрь (`/?preview=B`) sets the automatic path. The preview controls belong only to the prototype.

- **Desktop.** Play a vortex on arrival while the Hero is visible. The first pointer movement immediately takes over, even during loading or an automatic pass. Follow the pointer behind Hero content, clipped to the Hero. After about two seconds of inactivity the smoke clears to the dark background and rendering stops. While the Hero is visible, start another vortex three seconds after the last pointer movement, including the time spent fading. With no pointer input, pause for three seconds after each automatic pass has dissipated. Mirror successive passes and keep the demo automatic. Moving the pointer outside the Hero stops adding smoke. Scrolling the Hero out of view clears the trail, stops drawing and cancels pending repeats. On return, use any remaining idle time or start immediately if it has already elapsed.
- **Mobile.** While the Hero is visible, draw a vortex, let it dissipate, pause and repeat with slight path variations. Swipes only scroll. Stop when the Hero leaves the viewport and resume when it returns.
- **Performance.** Use the browser's frame cadence without a fixed FPS cap. Keep motion timing and smoke emission aligned with the pinned reference across refresh rates; its cadence-dependent density is accepted. Pause in hidden tabs. On sustained performance problems, lower simulation resolution first. If performance remains poor, stop and show the Poster.
- **Accessibility and failure.** Respect reduced motion on load and when the setting changes. Show the Poster when motion is disabled, JavaScript or required graphics support is unavailable, loading fails or the graphics context is lost. Keep content and navigation usable throughout.

## Desktop manual trail

[Story 027](../specs/027-home-interaction-polish/spec.md) adopts the moderate preview. Slow decay while the desktop pointer moves so earlier parts of a circular gesture stay visible longer. Restore the reference decay rate over the first 100 ms after movement stops to avoid prolonging the idle fade. Keep the reference dissipation window and three-second repeat. Automatic passes use the reference decay on desktop and mobile.
