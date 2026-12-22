"use client";

import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/hero/hero";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { afterFirstPaint } from "@/lib/after-first-paint";
import type { FluidQuality, mountFluid, Point } from "./fluid";

const FINE_POINTER = "(pointer: fine) and (hover: hover)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const VORTEX_MS = 3200;
const DESKTOP_REPEAT_DELAY_MS = 3000;
const MOBILE_PAUSE_MIN_MS = 1800;
const MOBILE_PAUSE_RANGE_MS = 1100;
const MOBILE_VERTICAL_VARIATION = 0.045;
const MOBILE_VERTICAL_PHASE_STEP = 2.4;
const WARMUP_FRAMES = 20;
const SAMPLE_MS = 1500;
const MIN_SAMPLE_FRAMES = 30;
const SLOW_AVERAGE_FRAME_MS = 28;
const DYE_TAPER_START_PX_PER_SECOND = 950;
const DYE_TAPER_END_PX_PER_SECOND = 3000;
const MAX_MANUAL_DYE_REDUCTION = 0.18;
const POINTER_STOP_TRANSITION_MS = 100;
const MOVING_TRAIL_PERSISTENCE = 1.55;

type VortexVariation = { mirror: boolean; verticalOffset: number };

function vortexPoint(progress: number, variation: VortexVariation): Point {
  const angle = 2.7 * Math.PI * progress;
  const radius = 0.56 - 0.47 * progress;
  const x = radius * Math.cos(angle);
  return [0.5 + (variation.mirror ? -x : x), 0.63 + 0.43 * radius * Math.sin(angle) + variation.verticalOffset];
}

function manualDyeScale(from: Point, to: Point, moveSeconds: number, width: number, height: number) {
  const speed = Math.hypot((to[0] - from[0]) * width, (to[1] - from[1]) * height) / moveSeconds;
  const taper = (speed - DYE_TAPER_START_PX_PER_SECOND) / (DYE_TAPER_END_PX_PER_SECOND - DYE_TAPER_START_PX_PER_SECOND);
  return 1 - MAX_MANUAL_DYE_REDUCTION * Math.max(0, Math.min(1, taper));
}

export function FluidCursorHero() {
  const host = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const hostElement = host.current;
    const hero = document.getElementById("hero");
    if (!hostElement || !hero || reduced) return;

    const desktop = window.matchMedia(FINE_POINTER).matches;
    setUnavailable(false);

    const layer = hostElement;
    const canvas = document.createElement("canvas");
    let fluid: ReturnType<typeof mountFluid> | undefined;
    let cancelled = false;
    let frame = 0;
    let repeatTimer = 0;
    let heroVisible = false;
    let pass = 0;
    let variation: VortexVariation = { mirror: false, verticalOffset: 0 };
    let repeatAt = 0;
    let lastFrame: number | undefined;
    let vortexStart: number | undefined;
    let point: Point | undefined;
    let previous: Point | undefined;
    let pointerOutside = false;
    let lastMove = 0;
    let previousMove = 0;
    let dissipationMs = 0;
    let quality: FluidQuality = "full";
    let warmupFrames = WARMUP_FRAMES;
    let sampleFrames = 0;
    let sampleMs = 0;

    function resetPerformance() {
      warmupFrames = WARMUP_FRAMES;
      sampleFrames = 0;
      sampleMs = 0;
    }

    function sustainedSlowdown(frameMs: number) {
      if (warmupFrames > 0) {
        warmupFrames--;
        return false;
      }
      sampleFrames++;
      sampleMs += frameMs;
      if (sampleMs < SAMPLE_MS || sampleFrames < MIN_SAMPLE_FRAMES) return false;
      const average = sampleMs / sampleFrames;
      sampleFrames = 0;
      sampleMs = 0;
      return average > SLOW_AVERAGE_FRAME_MS;
    }

    function clearRepeat() {
      window.clearTimeout(repeatTimer);
      repeatTimer = 0;
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = vortexStart = undefined;
      point = previous = undefined;
      resetPerformance();
      fluid?.reset();
    }

    function dispose() {
      clearRepeat();
      canvas.removeEventListener("webglcontextlost", fail);
      fluid?.dispose();
      fluid = undefined;
      canvas.remove();
    }

    function fail() {
      dispose();
      stop();
      setUnavailable(true);
    }

    function tick(now: number) {
      frame = 0;
      if (!fluid || !heroVisible || document.hidden) return;
      const rawDt = lastFrame === undefined ? undefined : (now - lastFrame) / 1000;
      const dt = rawDt === undefined ? 1 / 60 : Math.max(0.001, Math.min(0.05, rawDt));
      lastFrame = now;

      if (rawDt !== undefined && rawDt > 0 && sustainedSlowdown(rawDt * 1000)) {
        if (quality === "full") {
          quality = "reduced";
          fluid.setQuality("reduced");
          resetPerformance();
          previous = undefined;
        } else {
          fail();
          return;
        }
      }

      let phase = now / 1000;
      let emission = dt * 60;
      if (vortexStart !== undefined) {
        const elapsed = now - vortexStart;
        const progress = Math.max(0, Math.min(1, elapsed / VORTEX_MS));
        if (elapsed >= VORTEX_MS + dissipationMs) {
          const pause = desktop ? DESKTOP_REPEAT_DELAY_MS : MOBILE_PAUSE_MIN_MS + Math.random() * MOBILE_PAUSE_RANGE_MS;
          repeatAt = performance.now() + pause;
          stop();
          scheduleVortex();
          return;
        }
        point = vortexPoint(progress, variation);
        phase = 0.26 + progress * 0.52;
        emission = dt * 30;
      }
      const manual = vortexStart === undefined;
      const idleMs = Math.max(0, now - lastMove);
      if (!point || (manual && idleMs >= dissipationMs)) {
        stop();
        return;
      }

      try {
        const from = previous ?? point;
        const trailPersistenceWeight = Math.max(0, 1 - idleMs / POINTER_STOP_TRANSITION_MS);
        fluid.step({
          from,
          to: point,
          dt,
          phase,
          emissionScale: emission,
          persistence: manual ? 1 + (MOVING_TRAIL_PERSISTENCE - 1) * trailPersistenceWeight : 1,
          dyeScale: manual
            ? manualDyeScale(
                from,
                point,
                Math.max(0.001, (lastMove - previousMove) / 1000),
                layer.clientWidth,
                layer.clientHeight,
              )
            : 1,
        });
        previous = point;
        previousMove = lastMove;
        frame = requestAnimationFrame(tick);
      } catch {
        fail();
      }
    }

    function canStartVortex() {
      return !!fluid && heroVisible && !document.hidden && vortexStart === undefined;
    }

    function scheduleVortex() {
      clearRepeat();
      if (!canStartVortex()) return;
      repeatTimer = window.setTimeout(beginVortex, Math.max(0, repeatAt - performance.now()));
    }

    function beginVortex() {
      clearRepeat();
      if (!canStartVortex()) return;
      stop();
      const index = pass++;
      variation = {
        mirror: index % 2 === 1,
        verticalOffset: desktop ? 0 : MOBILE_VERTICAL_VARIATION * Math.sin(index * MOBILE_VERTICAL_PHASE_STEP),
      };
      vortexStart = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function pause(preserveRepeat: boolean) {
      clearRepeat();
      const now = performance.now();
      if (desktop) {
        if (vortexStart !== undefined) repeatAt = now + DESKTOP_REPEAT_DELAY_MS;
      } else if (!preserveRepeat || vortexStart !== undefined || repeatAt <= now) {
        repeatAt = 0;
      }
      stop();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || !event.isPrimary || document.hidden) return;
      const { left, top, width, height } = layer.getBoundingClientRect();
      const x = (event.clientX - left) / width;
      const y = 1 - (event.clientY - top) / height;
      if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) {
        pointerOutside = true;
        return;
      }
      const next: Point = [x, y];
      const now = performance.now();
      if (!frame || pointerOutside || vortexStart !== undefined || now - lastMove >= dissipationMs) {
        previous = next;
        previousMove = now;
      }
      pointerOutside = false;
      vortexStart = undefined;
      point = next;
      lastMove = now;
      repeatAt = now + DESKTOP_REPEAT_DELAY_MS;
      if (fluid && !frame) frame = requestAnimationFrame(tick);
      scheduleVortex();
    }

    function visibilityChanged() {
      if (document.hidden) {
        pause(true);
        return;
      }
      if (window.matchMedia(REDUCED_MOTION).matches) {
        fail();
        return;
      }
      scheduleVortex();
    }

    function leave(event: PointerEvent) {
      if (event.isPrimary && event.pointerType !== "touch" && vortexStart === undefined) {
        pointerOutside = true;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible) {
        scheduleVortex();
      } else {
        pause(false);
      }
    });
    observer.observe(hero);
    if (desktop) {
      hero.addEventListener("pointermove", move, { capture: true, passive: true });
      hero.addEventListener("pointerleave", leave);
    }
    document.addEventListener("visibilitychange", visibilityChanged);
    const cancelLoad = afterFirstPaint(async () => {
      try {
        const renderer = await import("./fluid");
        if (cancelled) return;
        fluid = renderer.mountFluid(canvas, layer);
        dissipationMs = renderer.DISSIPATION_MS;
        canvas.addEventListener("webglcontextlost", fail);
        layer.append(canvas);
        if (point && !document.hidden && heroVisible && performance.now() - lastMove < dissipationMs) {
          frame = requestAnimationFrame(tick);
        }
        scheduleVortex();
      } catch {
        if (!cancelled) fail();
      }
    });

    return () => {
      cancelled = true;
      cancelLoad();
      observer.disconnect();
      if (desktop) {
        hero.removeEventListener("pointermove", move, true);
        hero.removeEventListener("pointerleave", leave);
      }
      document.removeEventListener("visibilitychange", visibilityChanged);
      stop();
      dispose();
    };
  }, [reduced]);

  return (
    <Hero posterVisible={unavailable}>
      <div
        ref={host}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [-webkit-mask-image:linear-gradient(to_bottom,#000_88%,transparent_100%)] [mask-image:linear-gradient(to_bottom,#000_88%,transparent_100%)]"
      />
    </Hero>
  );
}
