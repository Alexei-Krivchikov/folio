# 03: Verify Fluid Cursor in the production build

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** 024-02

**Status:** ready-for-agent

## What to build

Verify the integrated home page in a production build against ADR 0009 and all seven browser scenarios in the spec. Compare motion over time with the two B references on prototype/fluid-cursor at 9735248. Keep verification browser-only.

## Acceptance criteria

- [ ] Scenarios 1–2: at 1440 px compare Шёлк with desktop B. Verify the opening vortex, alternating repeats after three seconds of rest, immediate pointer takeover, idle shutdown and a clean restart. Check that both modes stay clipped to the Hero and that drawing stops when the Hero leaves view.
- [ ] Scenario 3: compare two mobile passes with Вихрь at 390 px. Verify touch scrolling, pause cancellation and return. At 375 px check text fit, actions and overflow.
- [ ] Scenario 4: hide and restore the tab during motion and a pause. Visit the Projects index and a Case study, then go Back. Verify the cover transition, no smoke on other routes and one working effect on return.
- [ ] Scenario 5: record active frame cadence, pass duration, density and fade on available standard and high-refresh displays. Verify no fixed cap, both stages of degradation under sustained load and no degradation from intentional pauses.
- [ ] Scenario 6: check reduced motion at load and in both toggle directions, disabled JavaScript, blocked graphics loading, missing WebGL2 or floating-point support, initialization failure and context loss. Confirm readable content, usable navigation, the Poster and no uncaught application errors.
- [ ] Scenario 7: delay the graphics chunk and verify content paints on the dark background, then check the transition to motion without a flash of the gradient Poster. Confirm Aurora, demo controls and framing exceptions are absent. Prototype query parameters cannot activate previews.
- [ ] In Comments record results by scenario, browser, viewport, physical device or emulation, refresh rate and remaining gaps. Distinguish skipped checks from passes.
