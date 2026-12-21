"use client";

import { AccentText, buttonVariants, cn } from "@folio/ui";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { fadeUpVariants, staggerVariants } from "@/components/motion/variants";
import { HeroPoster } from "./hero-poster";

const STEP = 0.1;
const RISE = 28;
const DURATION = 0.7;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ posterVisible, children }: { posterVisible: boolean; children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const container = staggerVariants(reduced, { staggerChildren: 0 });
  const headline = staggerVariants(reduced, { staggerChildren: STEP });
  const enter = (index: number) =>
    fadeUpVariants(reduced, { y: RISE, duration: DURATION, delay: STEP * index, ease: EASE });
  const line = enter(0);
  const pill = enter(2);
  const subtitle = enter(3);
  const actions = enter(4);

  return (
    <section id="hero" className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden">
      <HeroPoster visible={posterVisible} />
      {children}
      <div className="mx-auto w-full max-w-5xl px-6 py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={pill}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-foreground/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-foreground md:text-xs md:tracking-[0.12em]"
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span>Open to offers</span>
          </motion.p>

          <motion.h1
            variants={headline}
            className="font-extrabold uppercase leading-[0.92] tracking-tight text-foreground text-[clamp(2.25rem,calc((100vw-3rem)/6.1),8rem)]"
          >
            <motion.span variants={line} className="block">
              Alexei{" "}
            </motion.span>
            <motion.span variants={line} className="block">
              Krivchikov
            </motion.span>
          </motion.h1>

          <motion.p
            variants={subtitle}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 md:text-2xl"
          >
            Frontend <AccentText className="text-foreground">developer</AccentText> building a visual chatbot editor and
            a real-time CRM inbox.
          </motion.p>

          <motion.div variants={actions} className="mt-8 flex flex-wrap gap-3">
            <Link href="#contact" className={cn(buttonVariants(), "max-md:h-11")}>
              Write to me
            </Link>
            <Link href="#projects" className={cn(buttonVariants({ variant: "outline" }), "max-md:h-11")}>
              See projects
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
