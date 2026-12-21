# Spec 024 — Fluid Cursor

Status: Done

## Problem Statement

Aurora gives the Hero ambient motion. A pointer-driven Signature moment needs an opening pass so visitors can see it before moving the pointer. The rest of the home page needs a quiet background for reading. On a phone, turning every swipe into a trail competes with reading. The effect also needs to leave the page responsive when graphics resources are limited.

## Solution

Replace Aurora with a warm smoke trail behind the Hero content. Open with a vortex so the visitor sees the effect immediately. On desktop the first pointer movement takes control inside the Hero. While the Hero is visible, the vortex returns after the pointer rests. On mobile the vortex repeats with subtle variations while the Hero is visible. The trail dissipates into the dark background. When motion is disabled or unavailable, the Hero keeps its static Poster.

## User Stories

1. As a first-time visitor, I want to see a vortex without moving the mouse, so that I discover the interaction on arrival.
2. As a desktop visitor, I want my first movement to take over immediately, so that I can interrupt the opening pass.
3. As a visitor reading below the Hero, I want a still background so I can focus on the content.
4. As a reader, I want the trail to disappear when I stop moving, so that I can focus on the text.
5. As a returning pointer user, I want a fresh trail at my current position, so that no streak crosses the page from an old position.
6. As a recruiter, I want to select text and use links through the effect, so that I can explore Projects and contact Alexei.
7. As a mobile visitor, I want to see the vortex without touching the screen, so that I can experience the Signature moment hands-free.
8. As a mobile reader, I want pauses and slight variations between passes, so that the motion feels natural.
9. As a touch user, I want swipes to scroll normally, so that navigating the page never paints smoke.
10. As a mobile visitor, I want motion to stop below the Hero and return with it, so that the effect runs only where I can see it.
11. As a visitor switching tabs, I want hidden animation to pause, so that it does not consume graphics resources in the background.
12. As a visitor on a high-refresh display, I want smooth movement with consistent timing and density, so that the trail retains its character.
13. As a visitor on a slower device, I want the effect to simplify before switching off, so that the page stays responsive.
14. As a visitor who prefers reduced motion, I want my setting respected immediately, so that I can read without animation even if I change it mid-visit.
15. As a visitor without working graphics or JavaScript, I want a complete Hero with a static background, so that the page remains usable.
16. As a visitor opening a Case study, I want the trail to stay on the home page, so that I can focus on the work.
17. As the site owner, I want the smoke to use the folio palette, so that it stays consistent with the rest of the site.

## Implementation Decisions

- Follow ADR 0009. Replace the Aurora renderer and its input handling. Keep the existing Hero composition, Poster, navigation, Section anchors and Project transitions. Own a single decorative, non-interactive Fluid Cursor layer clipped to the Hero. Keep it behind content and outside keyboard and accessibility navigation.
- Use the existing OGL and WebGL2 stack. Load after first paint without blocking content. Read the background and warm accents from the shared site palette per ADR 0008. Preserve the selected trail width, inertia, curl, shading and dissipation in both modes. Soften the dye from fast manual movements slightly while preserving the look of slow movements and the automatic demo.
- Use the existing fine-pointer and hover capability rule for desktop interaction. On arrival play an automatic vortex while the Hero is visible. The first pointer movement inside the Hero cancels automatic input immediately, including during startup. Seed the live trail at the pointer without drawing a connecting line from the vortex. Restart the automatic vortex three seconds after the last pointer movement. The pointer trail fades during that interval. When the vortex runs uninterrupted, wait three seconds after it dissipates before repeating. Mirror each successive automatic pass.
- On desktop, moving outside the Hero stops adding dye. After about two seconds without input, clear the trail and stop drawing. Leave the dark background visible. Scroll the Hero out of view to clear the trail, stop drawing and cancel any pending repeat. When the Hero returns, start the next vortex after any remaining pause. The first pointer movement inside the Hero seeds a fresh trail. A resting effect is distinct from a failed effect.
- On mobile, use automatic input only. Match the selected inward spiral behind the name. The reference draws for about 3.2 seconds, dissipates for about 2.15 seconds, then pauses for 1.8–2.9 seconds. Subsequent passes mirror direction and vary vertical placement slightly. Stop drawing and cancel pending repeats when the Hero leaves view. Resume when it returns. Preserve native scrolling.
- Drive motion by elapsed time at the browser's frame cadence. Apply no fixed FPS cap. Keep motion timing and smoke emission aligned with the pinned reference across refresh rates, including its cadence-dependent density as accepted in 024-03. Pause drawing and scheduled passes while the tab is hidden. Re-evaluate visibility and motion preferences on return. Release graphics resources, listeners and timers on departure.
- On sustained slow rendering, lower simulation resolution first. If performance remains poor at reduced quality, stop and show the Poster. Measure active rendering after warm-up, excluding deliberate pauses. Calibrate and record thresholds using browser evidence during implementation. ADR 0009 sets the order of degradation without prescribing a numeric cutoff.
- Use the shared dark background from first paint while the renderer loads. Reserve the gradient Poster for visitors whose effect is disabled or unavailable. Skip the effect with reduced motion enabled. Respond to preference changes in both directions. Preserve the Poster with JavaScript disabled, failed loading, missing WebGL2 or required floating-point rendering support, graphics initialization failure or context loss. Keep navigation and content available throughout.

## Testing Decisions

Use browser scenarios only, following the verification and degradation passes in spec 010. Observe the rendered home page, input response and browser performance traces. Compare motion over time against the pinned references at matching viewport sizes. Record browser, device or emulation, refresh rate, observed results and gaps. No separate automated state, timer or quality tests.

1. **Desktop arrival and takeover.** At 1440 px, open the home page without input. Observe a vortex, dissipation, a three-second pause and a mirrored pass. Reload and move the pointer midway through the pass. Check immediate takeover, no connecting streak and a new mirrored pass three seconds after the last motion. Move again during the pause to check that the countdown restarts. Compare a fast reversal and a slow curve with desktop B.
2. **Desktop lifetime.** Stop moving inside the Hero and check that drawing ceases after about two seconds without revealing the Poster. Scroll with active smoke until the Hero is partially visible and confirm smoke stays within its bounds. Scroll past the Hero and move the pointer over Projects and Contact. Verify no smoke and no draw calls. Return to the Hero and confirm the demo resumes and the first pointer movement starts a fresh trail. Select text, follow anchors and use keyboard navigation.
3. **Mobile loop.** At 390 px with touch input, watch two passes, including the pause and variation. Compare with mobile B. Repeat at 375 px for text fit, action visibility and horizontal overflow. Swipe during a pass and during a pause. Verify no finger trail, no rendering or delayed restart below the Hero, and one loop on return.
4. **Visibility and navigation.** Hide the tab during motion and during a mobile pause. Verify drawing stops and returning does not cause a burst or duplicate loop. Open the Projects index and a Case study, then go Back. Check the existing cover transition, absence of smoke on other routes and a single working effect on return.
5. **Timing and load.** Compare standard and high-refresh displays where available. Record active frame cadence, pass duration, density and fade time. Check for an artificial 30 FPS ceiling. Use a sustained graphics load or controlled frame pacing to exercise lower resolution, then persistent slowdown to the Poster. Verify normal idle periods never trigger degradation. Report any unverified device class separately.
6. **Accessibility and failure.** Start with reduced motion, toggle it off and on during motion, and verify the Poster and render activity each time. Separately disable JavaScript, block the graphics chunk, deny required graphics capabilities, force initialization failure and lose the context at runtime. Check the static Hero, readable text, usable links and absence of uncaught application errors.
7. **Production check.** Delay the renderer chunk and verify the first paint has the same dark background as desktop idle. Release the chunk and check for a clean transition into motion without the gradient Poster appearing. Confirm the preview controls and Aurora are absent, prototype query parameters do not expose demos, and normal framing protections remain intact.

## Out of Scope

- Smoke below the Hero, on the Projects index, in Case studies or on other routes.
- Touch drawing, a permanent effect picker, replay controls or mobile preview frames.
- Changes to page copy, layout, brand colors, navigation or Project transition behavior.
- Shipping the prototype branch or its development-only framing exception.

## Further Notes

- [ADR 0009 — Fluid Cursor](../../adr/0009-fluid-cursor.md) governs behavior. It supersedes the Aurora-specific interaction and visibility decisions in [spec 010](../010-hero-signature-moment/spec.md).
- Visual source: local branch `prototype/fluid-cursor`, commit `9735248`. In its development server, open `/?variant=B` for desktop **Шёлк** and `/?preview=B` for mobile **Вихрь**. Both use the same smoke intensity. The desktop prototype's manual demo is not the opening choreography. Use the mobile vortex for that pass.
- The mobile reference was reviewed in a desktop browser at mobile size. Physical phone performance remains unverified.
