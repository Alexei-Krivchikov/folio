# 02: One cover owns every Project cover surface

**Spec:** [023-project-presentation](../spec.md)

**Blocked by:** 023-01

**Status:** resolved

## What to build

One cover module renders all four surfaces: card, Featured card, Case study and next Project. It chooses aspect ratio, object position, quality, priority and `sizes` from a variant, derives the View transition name from the Project and applies the wrapper itself. Callers pass a Project and a variant; no surface imports the transition-name helper and no `sizes` string is written twice.

- [x] One cover component serves all four surfaces, each with a variant.
- [x] The transition name is owned by the cover, so a new call site cannot silently lose the morph.
- [x] `sizes`, ratio, object position, quality and priority are decided in one place and match today's values.
- [x] The grid, the Case study and the next Project use that cover; the separate cover component and the transition-name helper are gone.
- [x] ADR 0006's update paragraph describes the covers sharing one module.
- [x] No visual change; `check` is green.

## Comments

`pnpm check` passed. The built Projects section and all three Case study articles matched the baseline HTML, including cover transition names and responsive image attributes. Their image preload tags also matched. Browser verification is tracked in 023-03.
