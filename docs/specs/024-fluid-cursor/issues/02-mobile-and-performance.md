# 02: Mobile vortex and adaptive performance

**Spec:** [024-fluid-cursor](../spec.md)

**Blocked by:** 024-01

**Status:** ready-for-agent

## What to build

Reuse the opening vortex for a hands-free mobile Hero. Keep scrolling native and adapt both modes to page visibility, motion preferences, graphics support and sustained load.

## Acceptance criteria

- [ ] With touch input only, the visible Hero repeats mobile B (Вихрь) with the same Шёлк intensity. Draw for about 3.2 seconds, fade for about 2.15 seconds and pause for 1.8–2.9 seconds. Mirror successive passes and vary their height slightly. Swipes never draw.
- [ ] Leaving the mobile Hero stops rendering and cancels pending repeats. Returning resumes one loop. Desktop pointer interaction continues below the Hero. Preserve the desktop three-second repeat timing and Hero visibility rules from 024-01.
- [ ] Hidden tabs suspend drawing and scheduled passes. Returning checks visibility and motion preferences without a burst or duplicate loop. Leaving the home page releases graphics resources, timers and listeners.
- [ ] Both modes use elapsed time without a fixed FPS cap. Trail density and timing remain consistent across refresh rates.
- [ ] Measure active frames after warm-up, excluding idle time and pauses. Sustained slowdown lowers simulation resolution first. Persistent slowdown at reduced quality stops rendering and restores the Poster. Record the chosen thresholds and supporting browser measurements.
- [ ] Reduced motion at startup prevents loading the effect. Toggling the preference in either direction updates the page immediately. The Poster remains available without JavaScript and on graphics load, capability, initialization or context failure.
- [ ] Run browser scenarios 3–6, including touch at 390 and 375 px, backgrounding during a pause, route changes, controlled slowdown and failure cases. Record observations and unavailable device coverage in Comments.
