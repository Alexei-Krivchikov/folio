# 03: Project presentation looks the same, and still morphs

**Spec:** [023-project-presentation](../spec.md)

**Blocked by:** 023-02

**Status:** resolved

## What to build

Verify the four cover surfaces in the browser at the sizes the layout really uses, at desktop and mobile widths, including the card-to-Case-study morph and reduced motion.

- [x] Card, Featured card, Case study cover and next Project cover look exactly as before at 1440px and 375px.
- [x] Opening a Case study morphs the card cover into its cover; browser Back stays a plain swap.
- [x] With reduced motion the transition is off and the covers still render.
- [x] No horizontal scroll at 375px, no page exceptions, and `check` is green.

## Comments

- Compared local production builds at `b66ded3` (before the shared cover refactor) and `35d8485` (after it) in Chrome. All 18 settled cover captures matched pixel for pixel at 1440 × 900 and 375 × 812, with both standard and reduced motion. The comparison covered all three home cards, all three Case study covers and all three Next project covers, including the wrap to DominoCRM.
- With standard motion, opening each of the three Case studies from its home card at each width produced the matching View Transition group with animated old and new cover snapshots for 250 ms. Browser Back returned to the Projects section without invoking a View Transition at either width.
- With reduced motion enabled before loading the page, the Book Tracker card at 1440px and the Featured DominoCRM card at 375px opened their Case studies with decoded covers and no active View Transition animations.
- The home page and all three Case studies had no horizontal overflow at 375px. No uncaught page exceptions were captured. The Vercel Analytics script returned 404 on localhost. Verification used Chrome with emulated viewport widths.
- `pnpm check` passed.
