# 01: Desktop Fluid Cursor

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** None (can start immediately)

**Status:** resolved

## What to build

Replace Aurora with a single Fluid Cursor behind the Hero content. Play an opening vortex, repeat it automatically while the Hero is visible and let the visitor take control inside the Hero. Follow ADR 0009 and use both B references from the spec for motion and appearance. Use the shared dark background while the renderer loads. Keep the existing Poster as a fallback when motion is disabled or unavailable.

## Acceptance criteria

- [x] The home page paints the dark Hero background without gradients and loads the OGL and WebGL2 effect after first paint. The trail uses the shared palette and matches the width, inertia, curl, shading and dissipation of desktop B (Шёлк). Fast manual sweeps deposit slightly less dye. Slow movement and automatic passes retain their intensity.
- [x] On a fine pointer with hover, the automatic demo follows the inward spiral of mobile B (Вихрь). Successive passes mirror direction. With no input each pass dissipates, pauses for three seconds and repeats while the Hero is visible. The demo has no controls.
- [x] The first pointer movement inside the Hero takes over immediately, even during startup. The trail begins at the pointer without a streak from the vortex or a stale position. Any new movement postpones automatic drawing until three seconds after that movement, including the fade.
- [x] Manual smoke and the automatic demo stay clipped to the Hero, including when it is partially visible. Movement outside the Hero adds no smoke. Drawing stops after about two seconds of inactivity, or when the Hero leaves the viewport. Returning to the Hero resumes the demo after any remaining pause. The next pointer movement inside starts a fresh trail.
- [x] The effect stays behind content, outside focus and accessibility navigation. Text selection, links, keyboard navigation and Section anchors work. Other routes remain free of the effect.
- [x] Run browser scenarios 1 and 2 at 1440 px, including a fast reversal and a slow curve. Record observations against the pinned prototypes and any gaps in Comments.

## Comments

Awaiting the owner's visual review before closing this ticket.

Verified browser scenarios 1 and 2 in a local production build with Chrome on Windows, using an isolated Playwright session at 1440 × 900. The opening run sampled around 165 frames per second. Compared with desktop B (`/?variant=B`) at the same viewport and mobile B (`/?mobile=B`, the inner preview route) at 390 × 844, both from `9735248`.

- With no input, the spiral drew inward, faded to the dark background and stopped drawing. The first draw and the final fade frame spanned 5.35 s. After 3.01 s with no draws, the next pass entered from the opposite side.
- A pointer move midway through the pass took over from its own coordinates on the first frame, with the segment start and end at the same pointer position. A move while the renderer chunk was held also cancelled the opening pass. The Poster was visible during the delayed load. In one production run first contentful paint was at 40 ms and the renderer request started at 77 ms.
- Following manual movement there was a dark interval with no draws and Poster opacity at zero. The first mirrored frame arrived 3.006 s after the last pointer event. Moving again during that interval restarted the countdown.
- The fast reversal kept the warm highlight and curled edge of Шёлк, with a softer deposit than the pinned desktop reference. At the fastest part of the test the dye multiplier was 0.82. On the slow curve the multiplier stayed at 1 and the trail curled and diffused with the same warm palette. The mobile reference and desktop opening follow the same spiral in viewport coordinates, stretched to the desktop aspect ratio. Color and density vary with timing and viewport. The comparison used visual samples and WebGL draw and uniform observations.
- Before the Hero-only scope correction, the effect drew behind Projects and Contact, then went idle. The first movement after idle seeded at the new pointer position. Scrolling out of the Hero during an automatic pass stopped demo drawing, staying below kept it off past three seconds, and returning with the keyboard resumed it. Verified the Projects anchor, selecting Contact text during the drag, Tab and Enter on the Contact CTA, and no canvas on the DominoCRM Case study.
- The built-in browser could show the Poster but could not render the WebGL2 reference. WebGL checks used desktop Chrome. Mobile looping, the performance matrix and the full set of accessibility and graphics failure scenarios remain in 024-02 and 024-03.

Follow-up after visual review. Chrome at 1904 × 910 reproduced the warm gradient at full opacity during a delayed graphics load and its disappearance on startup. Repeated the delay and release in development and production after the fix. The Hero stayed dark while loading and on startup, with the heading and Projects bounds unchanged. Verified the fallback Poster in the production build with reduced motion, a blocked graphics chunk and forced WebGL context loss. The simulated immediate chunk abort in the development server did not settle the import. Production handled the same abort.

Follow-up after visual review. At 1440 × 900 in Chrome, a sweep over Experience produced 21 draw calls before the fix and zero after it. With the Hero partially visible, the canvas and Hero ended at the same viewport coordinate and the active trail stayed above Projects. Scrolling to Contact stopped both drawing and repeats even with pointer motion. Returning to the Hero with the keyboard resumed the vortex once its pause elapsed.

Owner visual review approved the desktop effect after the experimental 024-02 emission normalization was reverted in `3301c34 fix(web): restore Fluid Cursor prototype trail`. Closed together with 024-03 verification.
