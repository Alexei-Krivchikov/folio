# 02: Mobile vortex and adaptive performance

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** 024-01

**Status:** resolved

## What to build

Reuse the opening vortex for a hands-free mobile Hero. Keep scrolling native and adapt both modes to page visibility, motion preferences, graphics support and sustained load.

## Acceptance criteria

- [x] With touch input only, the visible Hero repeats mobile B (Вихрь) with the same Шёлк intensity. Draw for about 3.2 seconds, fade for about 2.15 seconds and pause for 1.8–2.9 seconds. Mirror successive passes and vary their height slightly. Swipes never draw.
- [x] Leaving the mobile Hero stops rendering and cancels pending repeats. Returning resumes one loop. Preserve the desktop three-second repeat timing and Hero-only rendering from 024-01.
- [x] Hidden tabs suspend drawing and scheduled passes. Returning checks visibility and motion preferences without a burst or duplicate loop. Leaving the home page releases graphics resources, timers and listeners.
- [x] Both modes use elapsed time without a fixed FPS cap. Trail density and timing remain consistent across refresh rates.
- [x] Measure active frames after warm-up, excluding idle time and pauses. Sustained slowdown lowers simulation resolution first. Persistent slowdown at reduced quality stops rendering and restores the Poster. Record the chosen thresholds and supporting browser measurements.
- [x] Reduced motion at startup prevents loading the effect. Toggling the preference in either direction updates the page immediately. The Poster remains available without JavaScript and on graphics load, capability, initialization or context failure.
- [x] Run browser scenarios 3–6, including touch at 390 and 375 px, backgrounding during a pause, route changes, controlled slowdown and failure cases. Record observations and unavailable device coverage in Comments.

## Comments

Implementation:

- Mobile is the non-`(pointer: fine) and (hover: hover)` mode. It attaches no pointer listeners, uses the same vortex path and Шёлк parameters as the opening pass, mirrors `pass % 2`, adds `0.045 * sin(pass * 2.4)` to the vertical coordinate, draws until `VORTEX_MS + DISSIPATION_MS` (5.354 s), then pauses `1800 + random * 1100` ms. The desktop repeat remains 3000 ms.
- On mobile, leaving the Hero clears the repeat timer and resets the schedule, so returning starts one fresh pass. Hiding during a mobile pause preserves the remaining pause; hiding during motion cancels it. On desktop the remaining pause is preserved; hiding or scrolling out mid-pass gives the standard 3 s pause. Returning from a hidden tab checks the reduced-motion query explicitly before scheduling. Cleanup cancels the load, observer, listeners and timer, resets the fluid and releases the WebGL context and canvas.
- Performance sampling uses only active rAF frames. It skips 20 warm-up frames per active run, then evaluates a window of at least 1500 ms and 30 frames. An average frame interval above 28 ms (about 36 FPS or lower) lowers the simulation size from 156 to 104; the next sustained slow window disposes the renderer and returns the Poster. Stopping or pausing resets the window and warm-up, so idle time is never measured.
- Shader physics, emission scaling and the advection denominator stay identical to the prototype reference. An experimental emission normalization was reverted after desktop visual review because it made the high-refresh desktop trail heavier and more abrupt than the approved reference.

Browser evidence, unless noted: local production build served on localhost, Chrome 159.0.8154.112 on Windows, headless with software WebGL and no physical phone or real high-refresh display. Standard refresh was controlled with a 15 ms rAF pacing wrapper; unthrottled headless Chrome ran near 165 FPS. This is emulation, not hardware display evidence.

### Scenario 3 — mobile loop (390 × 844 touch, device scale 2)

- First pass drew from 777.8 ms to 6125.8 ms: 5348 ms total including the 2.15 s fade. The next pass started 2793.8 ms after the first ended; another run paused 1945 ms and 2254.5 ms, all inside 1.8–2.9 s. Final timing runs measured 5334–5349 ms and 2143–2152 ms fade.
- Comparing two passes sample by sample gave mirror error 0.00077 in x and vertical offset +0.03044, matching `0.045 * sin(2.4) = 0.03043`.
- A touch swipe during a pass scrolled 339 px with the Hero still visible; draw cadence stayed 6.12 ms/frame, endpoint jumps stayed below 0.014 normalized, and the path stayed on the spiral. A swipe during a pause scrolled 295 px and added 0 draws in the 777 ms window, with no immediate restart.
- Scrolling past the Hero (`scrollY 1692`, Hero bottom at −848) produced 0 draws over 4 s. Returning to the top started exactly one run 7.8 ms later.
- At 375 × 812 there was no horizontal overflow (`scrollWidth 375`), both headline spans fit 327 px, and both CTAs were visible at y 534–578.

### Scenario 4 — visibility and navigation

- Headless Chrome keeps all pages visible, so tab visibility was changed through a controlled `document.hidden` / `visibilityState` override and `visibilitychange` event. Hiding during motion produced 0 draws for 1.2 s; returning started one run at 6.06 ms/frame and 21 draws/frame. Hiding through a 3.5 s mobile pause produced 0 draws; returning started one run at 6.06 ms/frame with 21 draws/frame. A short 0.4 s hide during a pause retained 1.66 s of the remaining pause and then started one run (total pause about 2.47 s, inside 1.8–2.9 s).
- On desktop, hiding for 1 s during a pass and returning started one pass after 1993.6 ms (the remaining 3 s pause), with 0 draws while hidden. Desktop auto-repeat gaps measured about 3.0 s.
- There is no separate `/projects` index route in the app. The Projects Section on the home page and the DominoCRM Case study were visited. Opening the Case study from its card called `document.startViewTransition` once and left 0 canvases, no Hero and 0 subsequent fluid draws; browser Back returned to `/` with one canvas, poster opacity 0, one active run (138 frames) and no additional View Transition. Pointer movement over the Projects Section produced 0 draws. Hero and canvas bounds stayed identical when scrolled out.

### Scenario 5 — timing, density and degradation

- Mobile pass at unthrottled headless cadence: average interval 6.06 ms (~165 FPS), duration 5349 ms, fade 2152 ms. At controlled 15 ms pacing: average 15.87 ms (~63 FPS), duration 5334 ms, fade 2143 ms. No 30 FPS cap was observed.
- The temporary emission normalization measured sampled brightness within about 2% between unthrottled and controlled 60 Hz, but it visibly changed desktop high-refresh weight and was reverted. With the prototype emission restored, density remains timing/viewport dependent as recorded in 024-01; timing and fade remain elapsed-time driven.
- Threshold calibration with controlled rAF pacing on the mobile fluid grid: 15 ms pacing measured 15.84 ms average and stayed full; 22 ms measured 23.02 ms and stayed full; 26 ms measured 26.95 ms and stayed full; 30 ms measured 30.86 ms and lowered to reduced-size targets; 45 ms measured 47.43 ms and lowered first, then fell back to the Poster.
- Reduced-resolution textures changed from 72×156 simulation / 360×780 smoke to 48×104 / 240×520. With 45 ms pacing, reduction happened about 3.2 s after load; a run that restored normal pacing after reduction kept one canvas and poster opacity 0 through 7.76 s; persistent pacing removed the canvas and showed the Poster at 5.73 s. Normal idle looping across multiple passes (13.5 s) never changed texture sizes.
- CPU throttling was not used as evidence because the earlier software-WebGL check showed it does not change the render cadence. Physical 60 Hz, 120 Hz and 144 Hz displays remain unverified.

### Scenario 6 — accessibility and failure

All cases showed the static Poster with readable headline and two CTAs, 0 canvases and no uncaught page errors. The normal 404 for Vercel Analytics on localhost was isolated from application errors.

- Reduced motion at load: poster opacity 1, 0 canvases, fluid chunk not requested. Toggling off requested the chunk, mounted one canvas and hid the poster; toggling back removed the canvas and restored poster opacity 1.
- JavaScript disabled: poster opacity 1, 0 canvases, content intact.
- Blocked fluid chunk: poster opacity 1, 0 canvases; the aborted chunk produced network resource errors but no page error.
- Missing WebGL2, missing `EXT_color_buffer_float`, forced shader link failure and forced runtime `WEBGL_lose_context` loss: poster opacity 1 and 0 canvases after failure; context loss transitioned from one canvas and poster opacity 0 to 0 canvases and poster opacity 1.

Scenario 7 (production chunk delay, prototype-parameter framing checks) remains for 024-03.
