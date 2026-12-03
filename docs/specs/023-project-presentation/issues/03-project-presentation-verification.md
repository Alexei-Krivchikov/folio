# 03: Project presentation looks the same, and still morphs

**Spec:** [023-project-presentation](../spec.md)

**Blocked by:** 023-02

**Status:** ready-for-agent

## What to build

Verify the four cover surfaces in the browser at the sizes the layout really uses, at desktop and mobile widths, including the card-to-Case-study morph and reduced motion.

- [ ] Card, Featured card, Case study cover and next Project cover look exactly as before at 1440px and 375px.
- [ ] Opening a Case study morphs the card cover into its cover; browser Back stays a plain swap.
- [ ] With reduced motion the transition is off and the covers still render.
- [ ] No horizontal scroll at 375px, no page exceptions, and `check` is green.
