# 03: Verify Fluid Cursor in the production build

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** 024-02

**Status:** ready-for-human

## What to build

Verify the integrated home page in a production build against ADR 0009 and all seven browser scenarios in the spec. Compare motion over time with the two B references on prototype/fluid-cursor at 9735248. Keep verification browser-only.

## Acceptance criteria

- [x] Scenarios 1–2: at 1440 px compare Шёлк with desktop B. Verify the opening vortex, alternating repeats after three seconds of rest, immediate pointer takeover, idle shutdown and a clean restart. Check that both modes stay clipped to the Hero and that drawing stops when the Hero leaves view.
- [x] Scenario 3: compare two mobile passes with Вихрь at 390 px. Verify touch scrolling, pause cancellation and return. At 375 px check text fit, actions and overflow.
- [x] Scenario 4: hide and restore the tab during motion and a pause. Visit the Projects index and a Case study, then go Back. Verify the cover transition, no smoke on other routes and one working effect on return.
- [ ] Scenario 5: record active frame cadence, pass duration, density and fade on available standard and high-refresh displays. Verify no fixed cap, both stages of degradation under sustained load and no degradation from intentional pauses. Measurements and degradation checks pass, but the spec/ADR refresh-rate density consistency requirement conflicts with the approved prototype look (see Comments); owner decision needed.
- [x] Scenario 6: check reduced motion at load and in both toggle directions, disabled JavaScript, blocked graphics loading, missing WebGL2 or floating-point support, initialization failure and context loss. Confirm readable content, usable navigation, the Poster and no uncaught application errors.
- [x] Scenario 7: delay the graphics chunk and verify content paints on the dark background, then check the transition to motion without a flash of the gradient Poster. Confirm Aurora, demo controls and framing exceptions are absent. Prototype query parameters cannot activate previews.
- [x] In Comments record results by scenario, browser, viewport, physical device or emulation, refresh rate and remaining gaps. Distinguish skipped checks from passes.

## Comments

Verified the integrated home page in a local production build from the final tree (`3301c34` after restoring the prototype shader physics) served with `next start` on localhost:3210. The pinned reference `prototype/fluid-cursor` at `9735248` was archived read-only to a temporary directory and served with `next dev --webpack` on localhost:3211: `/?variant=B` for desktop **Шёлк** and `/?preview=B` for the mobile preview wrapper. The wrapper hosts the mobile home in an iframe at 390 px whose `src` is `/?mobile=B`; that inner route was opened directly at the matching 390×844 viewport to collect mobile **Вихрь** path and cadence samples.

Environment: Chrome 159.0.8154.112 on Windows, headless with software WebGL (`--enable-unsafe-swiftshader`); desktop viewport 1440×900; mobile emulation 390×844 and 375×812 with touch and device scale 2. Unthrottled headless Chrome ran at about 164–165 FPS; controlled standard cadence used a 15 ms rAF pacing wrapper (measured 15.7–16.1 ms/frame, about 62–63 FPS). Unavailable physical device coverage is listed under Gaps. All checks produced no uncaught page errors; the localhost Vercel Analytics 404 and the intentionally aborted chunk network errors were the only console/network noise.

### Scenario 1 — desktop arrival and takeover

- Unthrottled 1440×900 arrival with no input: opening pass from 874.9 ms to 6227 ms (5352 ms including the 2.15 s dissipation), 880 frames at 6.09 ms average (~164 FPS), full 156×98 simulation / 780×490 smoke targets. The next pass started at 9238.9 ms: a 3011.9 ms resting gap after dissipation. Pass 2 started at (−0.059, 0.634) versus (1.06, 0.63) for pass 1; sampled mirror error was 0.00085. The Poster stayed at opacity 0 during the pause and one canvas remained.
- Reload and pointer movement midway through the opening pass (around 1.1 s): the first manual frame had `startPoint === endPoint === (0.2917, 0.5222)`, exactly the pointer position at (420, 430), so there was no connecting streak from the vortex. Manual frames followed the pointer; the last draw was 2150.3 ms after the last pointer event and the next automatic pass began 3005.0 ms after that event, starting mirrored at (−0.0591, 0.6337).
- Moving again during that next pause: the pass had ended at 9847.9 ms and the pointer moved at 10777.4 ms (about 0.93 s into the pause). The automatic pass restarted 3005.4 ms after the last move, not at the old countdown end (which would have been about 12.8 s), confirming the countdown restarts.
- Comparison with desktop B (`/?variant=B`) at controlled standard cadence: production and reference both followed the same fast-reversal path (12 unique endpoints, same last point) and slow curve (40 endpoints). Fast-reversal canvas snapshot excess was 52.0M (production) versus 53.4M (reference), about 2.6% softer, with production `dyeScale` ranging 0.82–1 and median emission 0.96 versus 1; centroid was within about 12 px at 1440×900. Slow-curve snapshot excess was 2.696M versus 2.703M (about 0.3% difference), centroid within 5 px, `dyeScale` 1 throughout, median emission 0.94 versus 1. Both had similar warm palette and curl; the slight fast-move softening is the intended spec taper.

### Scenario 2 — desktop lifetime

- Stopping inside the Hero: the last draw was 2150.5 ms after the last move, then 0 draws occurred before the scheduled restart; the Poster remained opacity 0 and the canvas remained mounted. Resting idle is distinct from the failed state.
- Partial Hero at `scrollY 500`: Hero, layer and canvas bounds all matched exactly at `[-500, 400, 0, 1440]`; pointer movement continued drawing while partially visible and the canvas stayed within those bounds (no smoke over Projects as it entered the viewport).
- Scrolled past the Hero (`scrollY 1100`, Hero bottom −200) and over Projects, then to Contact (`scrollY 3769`, Hero bottom −2869): pointer movement produced 0 draw calls. Returning to the top with a remaining pause resumed exactly one auto run after 1202.9 ms (397 frames); the first pointer movement afterwards seeded a fresh trail at the pointer with no streak from the previous position.
- Selection: dragging across the subtitle selected `"rontend developer building a visual chatbot editor"` (non-empty selection). Accessibility: the fluid layer has `aria-hidden="true"`, `pointer-events: none`; the canvas has `tabIndex -1` and is not a focus stop. Tab order in the Hero was `Write to me` (`#contact`), then `See projects` (`#projects`); Enter navigated to `#projects` (section top ~108 px below viewport top). Clicking `Write to me` navigated to `#contact` (top ~110 px).

### Scenario 3 — mobile loop

- Production at 390×844 touch emulation: pass 1 ran 5348.7 ms (884 frames, 6.06 ms average), paused 2345.3 ms, pass 2 ran 5351.7 ms. Pass 1 started at (1.06, 0.63) and pass 2 at (−0.0599, 0.6608); mirror error 0.00066 and vertical offset 0.03058 (the formula's `0.045 * sin(2.4) = 0.03043`).
- Mobile B reference at `/?mobile=B`, same viewport: pass durations 5354.7 and 5357.4 ms, pause 2460.9 ms, mirror error ≈0, vertical offset 0.03040; same 72×156 / 360×780 targets. Time-aligned pass-1 points matched closely: at 1000 ms production (0.1344, 0.7123) vs reference (0.1357, 0.7137), at 2000 ms (0.6496, 0.5355) vs (0.6479, 0.5348), at 3000 ms (0.4873, 0.6808) vs (0.4883, 0.6811). Production starts after first paint (~778 ms) versus reference mount (~977 ms).
- Touch swipe during a pass scrolled 344 px while the Hero remained visible (top −344, bottom 500); frame cadence stayed 6.06 ms, maximum endpoint jump was 0.0075 normalized, and the spiral path did not follow the finger. A swipe during the pause scrolled from 344 to 658 px and added 0 draws in a 757 ms window, with no restart. No finger trail was rendered.
- Scrolled below the Hero (`scrollY 1688`, Hero bottom −844): 0 draws over 4.2 s. Returning to the top produced exactly one run, first draw 6.5 ms after return (189 frames in the 1.2 s window).
- At 375×812: no horizontal overflow (`scrollWidth 375`), both headline spans fit 327 px, both CTAs visible at y 534–577, one canvas.

### Scenario 4 — visibility and navigation

- Headless pages report visible, so visibility was switched with a controlled `document.hidden`/`visibilityState` override and a `visibilitychange` event. Hidden during mobile motion: 0 draws over 1.2 s; returning started one run (167 frames, 6.06 ms average, 21 draws/frame). Hidden through a 3.5 s mobile pause: 0 draws; returning started one run (200 frames, 6.06 ms average, 21 draws/frame) with no burst or duplicate loop.
- Hidden during desktop motion for 1 s: 0 draws while hidden; returning started one pass after 1995.8 ms (the remaining 3 s pause). Desktop auto-repeat gap measured 3012 ms; no duplicate runs.
- There is no separate `/projects` index route in the app; the Projects Section on the home page was used as the deliberate stand-in for that named surface, so this is a substitution rather than a check of a non-existent route. Opening the DominoCRM Case study from its card invoked `document.startViewTransition` once; animations included `::view-transition-group(project-cover-dominocrm)`, old and new cover snapshots for 250 ms, and finished cleanly. The Case study had 0 canvases, no Hero and 0 subsequent fluid draws. Browser Back returned to `/` with one canvas, one active run (128 frames in the 1 s window), Poster opacity 0 and no additional View Transition call.

### Scenario 5 — timing and load

- Production mobile pass at unthrottled headless cadence: 6.057 ms average (~165 FPS), 5348 ms pass duration, 2148 ms fade (total minus the 3.2 s draw). At controlled 15 ms pacing: 15.826 ms average (~63 FPS), 5334 ms duration, 2134 ms fade. Reference mobile B measured 6.218 ms / 5354 ms and 15.716 ms / 5359 ms respectively. No 30 FPS ceiling was observed.
- Sampled canvas brightness at pass phases 0.4/0.5/0.6/0.7/0.77: production unthrottled sums 3.027M/2.550M/1.788M/0.983M/0.674M (total 9.022M) versus controlled 60 Hz sums 4.795M/4.444M/2.243M/1.078M/0.659M (total 13.219M). Pinned mobile B gave 2.995M/2.535M/1.797M/0.977M/0.688M and 4.680M/4.391M/2.109M/1.015M/0.649M (totals 8.992M and 12.844M). Production totals match the pinned reference within 0.3% (unthrottled) and 2.9% (controlled 60 Hz); per-phase differences range 0.1–6.4% (the largest are 0.6/0.7 in controlled mode: 2.243M vs 2.109M and 1.078M vs 1.015M). Density remains cadence-dependent in both production and reference: sampled total was about 32% lower at unthrottled ~165 FPS than at controlled ~63 FPS, which conflicts with the spec/ADR requirement to keep density consistent across refresh rates. An experimental normalization that changed this was reverted because it altered the owner's approved desktop reference weight. This is an unresolved spec/ADR gap for owner decision, not a passed consistency check.
- Degradation on the final build with controlled pacing: with 45 ms pacing the first draw was at 741 ms, reduced targets (72×156 / 360×780 → 48×104 / 240×520) appeared at 3295 ms; restoring normal pacing kept one canvas and Poster opacity 0 through 7849 ms (no fallback); persistent pacing removed the canvas and showed the Poster (opacity 1) at 5652 ms. The 2357 ms reduction-to-fallback wall-clock interval includes frame pacing jitter and the longer frame where targets were resized (50 ms polling); the steady threshold rule is 20 warm-up frames plus a window of at least 1500 ms and 30 active frames. Calibration from 024-02: averages 15.84 ms, 23.02 ms and 26.95 ms stayed full, 30.86 ms reduced, 47.43 ms reduced then fell back. Normal idle looping across two full passes (15.5 s) and desktop arrival (11.5 s) stayed at full resolution and never degraded.
- CPU throttling was not used because the earlier software-WebGL test showed it does not change rendering cadence; controlled rAF pacing was the load proxy. Desktop refresh cadence was emulated, not measured on physical panels (see Gaps).

### Scenario 6 — accessibility and failure

All failure cases showed the Poster and readable content (heading `Alexei Krivchikov`, 2 CTAs, 3394 chars of body text) with no uncaught page errors.

- Reduced motion at load: Poster opacity 1, 0 canvases, 0 draws, fluid chunk not requested. Toggling to no-preference requested the chunk, mounted one canvas and started rendering (2163 draw calls in 700 ms; Poster opacity 0). Toggling back to reduce removed the canvas, restored Poster opacity 1, and after settling added 0 draw calls over 500 ms.
- JavaScript disabled: Poster opacity 1, 0 canvases, content intact; native links remained usable: `See projects` scrolled to `#projects` (`projectsTop 0`), and the `DominoCRM` card navigated to `/projects/dominocrm` with 0 Hero canvases.
- Blocked fluid chunk: Poster opacity 1, 0 canvases; aborted chunk produced only network resource errors.
- Missing WebGL2: Poster opacity 1, 0 canvases. Missing `EXT_color_buffer_float`: Poster opacity 1, 0 canvases. Forced shader link failure: Poster opacity 1, 0 canvases. Forced runtime `WEBGL_lose_context` loss: before loss one canvas and Poster opacity 0; after loss 0 canvases and Poster opacity 1. Navigation/content anchors unaffected.

### Scenario 7 — production check

- Delayed renderer chunk by pausing its network route: first paint/FCP arrived at 120–132 ms with the chunk requested at about 180–191 ms after navigation; while held (163–167 ms additionally), the page had 0 canvases, 0 draws, Poster opacity 0, body/main background `rgb(11, 9, 8)`. Sampled first-paint pixels averaged `[16.6, 14.6, 13.6]`, exactly matching the desktop idle sample after the first pass had dissipated and Poster was hidden.
- Releasing the chunk appended one canvas, produced 4242 draws in the following 1.2 s, allocated 156×98 / 780×490 targets, and 82 Poster samples at 15 ms intervals never observed opacity above 0 or a standalone `opacity-100` class; no gradient Poster flash occurred.
- Query parameters `?variant=B`, `?preview=B`, `?mobile=B` and `?variant=B&preview=B` on production stayed on the normal home page: one Hero fluid canvas, 0 iframes, active auto draws (~3.1–3.3k in 1 s), no switcher names (`Шёлк`, `Вихрь`, `Волна`, `Каскад`, `Заново`, `Нужен WebGL 2`), no demo/replay controls, and no `hero-shader`/Aurora requests. Aurora source files are gone and the production page contains only the Fluid Cursor canvas.
- Framing headers for `/`, `/?variant=B`, `/?preview=B` and `/?mobile=B` all returned `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`; the prototype's development `SAMEORIGIN` exception for `?mobile=` was not shipped.

### Gaps

- No physical phone, tablet, GPU, or real standard/high-refresh monitor was available; refresh-rate and mobile performance evidence is headless Chrome + software WebGL + controlled rAF pacing, and browser touch scrolling was exercised through CDP touch events in emulation rather than on a physical device.
- Real tab visibility was simulated through the visibility API override because headless tabs report visible; this exercises the `visibilitychange` path but not OS-level throttling.
- The unresolved refresh-rate density gap in Scenario 5 requires an owner decision between the spec/ADR wording and the approved pinned-reference look.
