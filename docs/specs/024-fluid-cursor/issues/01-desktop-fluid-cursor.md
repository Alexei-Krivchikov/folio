# 01: Desktop Fluid Cursor

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

## What to build

Replace Aurora with a single Fluid Cursor behind the home page content. Play one opening vortex and let the visitor take control anywhere on the page. Follow ADR 0009 and use both B references from the spec for motion and appearance. Keep the existing Poster available while the renderer loads and for visitors without an active effect.

## Acceptance criteria

- [ ] The home page loads the OGL and WebGL2 effect after first paint. The trail uses the shared palette and matches the width, inertia, curl, shading and dissipation of desktop B (Шёлк).
- [ ] On a fine pointer with hover, one automatic pass follows the inward spiral of mobile B (Вихрь). With no input it dissipates and stops. Scrolling or resting never repeats it.
- [ ] The first pointer movement takes over immediately, even during startup. The trail begins at the pointer without a streak from the vortex or a stale position.
- [ ] Below the Hero, the trail still follows the pointer through Projects and Contact. After about two seconds of inactivity drawing stops on the dark background. The next movement starts a fresh trail.
- [ ] The effect stays behind content, outside focus and accessibility navigation. Text selection, links, keyboard navigation and Section anchors work. Other routes remain free of the effect.
- [ ] Run browser scenarios 1 and 2 at 1440 px, including a fast reversal and a slow curve. Record observations against the pinned prototypes and any gaps in Comments.
