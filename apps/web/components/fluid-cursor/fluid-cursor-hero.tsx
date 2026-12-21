"use client";

import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/hero/hero";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { afterFirstPaint } from "@/lib/after-first-paint";
import type { mountFluid, Point } from "./fluid";

const FINE_POINTER = "(pointer: fine) and (hover: hover)";
const VORTEX_MS = 3200;
const REPEAT_DELAY_MS = 3000;
const DYE_TAPER_START_PX_PER_SECOND = 950;
const DYE_TAPER_END_PX_PER_SECOND = 3000;
const MAX_MANUAL_DYE_REDUCTION = 0.18;

function vortexPoint(progress: number, mirror: boolean): Point {
  const angle = 2.7 * Math.PI * progress;
  const radius = 0.56 - 0.47 * progress;
  const x = radius * Math.cos(angle);
  return [0.5 + (mirror ? -x : x), 0.63 + 0.43 * radius * Math.sin(angle)];
}

function manualDyeScale(from: Point, to: Point, moveSeconds: number) {
  const speed = Math.hypot((to[0] - from[0]) * innerWidth, (to[1] - from[1]) * innerHeight) / moveSeconds;
  const taper = (speed - DYE_TAPER_START_PX_PER_SECOND) / (DYE_TAPER_END_PX_PER_SECOND - DYE_TAPER_START_PX_PER_SECOND);
  return 1 - MAX_MANUAL_DYE_REDUCTION * Math.max(0, Math.min(1, taper));
}

export function FluidCursorHero() {
  const host = useRef<HTMLDivElement>(null);
  const initialInput = useRef(false);
  const passes = useRef(0);
  const reduced = usePrefersReducedMotion();
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const layer = host.current;
    const finePointer = window.matchMedia(FINE_POINTER);
    const hero = document.getElementById("hero");
    if (!layer || !hero || reduced) return;
    if (!finePointer.matches) {
      setUnavailable(true);
      return;
    }
    setUnavailable(false);

    const canvas = document.createElement("canvas");
    let fluid: ReturnType<typeof mountFluid>;
    let cancelled = false;
    let frame = 0;
    let repeatTimer = 0;
    let heroVisible = false;
    let mirror = false;
    let repeatAt = passes.current || initialInput.current ? performance.now() + REPEAT_DELAY_MS : 0;
    let lastFrame: number | undefined;
    let vortexStart: number | undefined;
    let point: Point | undefined;
    let previous: Point | undefined;
    let pointerOutside = false;
    let lastMove = 0;
    let previousMove = 0;
    let fadeMs = 0;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = vortexStart = undefined;
      point = previous = undefined;
      fluid?.reset();
    }

    function dispose() {
      window.clearTimeout(repeatTimer);
      canvas.removeEventListener("webglcontextlost", fail);
      fluid?.dispose();
      fluid = undefined;
      canvas.remove();
    }

    function fail() {
      clear();
      dispose();
      setUnavailable(true);
    }

    function tick(now: number) {
      frame = 0;
      if (!fluid || document.hidden) return;
      const dt = lastFrame === undefined ? 1 / 60 : Math.max(0.001, Math.min(0.05, (now - lastFrame) / 1000));
      lastFrame = now;

      let phase = now / 1000;
      let emission = dt * 60;
      if (vortexStart !== undefined) {
        const elapsed = now - vortexStart;
        const progress = Math.max(0, Math.min(1, elapsed / VORTEX_MS));
        if (elapsed >= VORTEX_MS + fadeMs) {
          repeatAt = performance.now() + REPEAT_DELAY_MS;
          clear();
          scheduleVortex();
          return;
        }
        point = vortexPoint(progress, mirror);
        phase = 0.26 + progress * 0.52;
        emission = dt * 30;
      }
      if (!point || (vortexStart === undefined && now - lastMove >= fadeMs)) {
        clear();
        return;
      }

      try {
        const from = previous ?? point;
        fluid.step({
          from,
          to: point,
          dt,
          phase,
          emissionScale: emission,
          dyeScale:
            vortexStart === undefined
              ? manualDyeScale(from, point, Math.max(0.001, (lastMove - previousMove) / 1000))
              : 1,
        });
        previous = point;
        previousMove = lastMove;
        frame = requestAnimationFrame(tick);
      } catch {
        fail();
      }
    }

    function scheduleVortex() {
      window.clearTimeout(repeatTimer);
      if (!fluid || !heroVisible || document.hidden || vortexStart !== undefined) return;
      repeatTimer = window.setTimeout(beginVortex, Math.max(0, repeatAt - performance.now()));
    }

    function beginVortex() {
      if (!heroVisible || document.hidden) return;
      clear();
      vortexStart = performance.now();
      mirror = passes.current % 2 === 1;
      passes.current++;
      frame = requestAnimationFrame(tick);
    }

    function stopVortex() {
      window.clearTimeout(repeatTimer);
      if (vortexStart === undefined) return;
      repeatAt = performance.now() + REPEAT_DELAY_MS;
      clear();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || !event.isPrimary || document.hidden) return;
      const next: Point = [event.clientX / innerWidth, 1 - event.clientY / innerHeight];
      const now = performance.now();
      if (!frame || pointerOutside || vortexStart !== undefined || now - lastMove >= fadeMs) {
        previous = next;
        previousMove = now;
      }
      pointerOutside = false;
      initialInput.current = true;
      vortexStart = undefined;
      point = next;
      lastMove = now;
      repeatAt = now + REPEAT_DELAY_MS;
      if (fluid && !frame) frame = requestAnimationFrame(tick);
      scheduleVortex();
    }

    function visibilityChanged() {
      if (document.hidden) {
        stopVortex();
        clear();
      } else {
        scheduleVortex();
      }
    }

    function leave(event: PointerEvent) {
      if (event.isPrimary && event.pointerType !== "touch" && vortexStart === undefined) {
        pointerOutside = true;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible) scheduleVortex();
      else stopVortex();
    });
    observer.observe(hero);
    window.addEventListener("pointermove", move, { capture: true, passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibilityChanged);
    const cancelLoad = afterFirstPaint(async () => {
      try {
        const renderer = await import("./fluid");
        if (cancelled) return;
        fluid = renderer.mountFluid(canvas);
        if (!fluid) {
          fail();
          return;
        }
        fadeMs = renderer.DISSIPATION_MS;
        canvas.addEventListener("webglcontextlost", fail);
        layer.append(canvas);
        if (point) frame = requestAnimationFrame(tick);
        scheduleVortex();
      } catch {
        if (!cancelled) fail();
      }
    });

    return () => {
      cancelled = true;
      cancelLoad();
      observer.disconnect();
      window.removeEventListener("pointermove", move, true);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibilityChanged);
      clear();
      dispose();
    };
  }, [reduced]);

  return (
    <>
      <div ref={host} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />
      <Hero posterVisible={unavailable} />
    </>
  );
}
