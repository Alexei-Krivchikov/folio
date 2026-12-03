# 02: One cover owns every Project cover surface

**Spec:** [023-project-presentation](../spec.md)

**Blocked by:** 023-01

**Status:** ready-for-agent

## What to build

One cover module renders all four surfaces: card, Featured card, Case study and next Project. It chooses aspect ratio, object position, quality, priority and `sizes` from a variant, derives the View transition name from the Project and applies the wrapper itself. Callers pass a Project and a variant; no surface imports the transition-name helper and no `sizes` string is written twice.

- [ ] One cover component serves all four surfaces, each with a variant.
- [ ] The transition name is owned by the cover, so a new call site cannot silently lose the morph.
- [ ] `sizes`, ratio, object position, quality and priority are decided in one place and match today's values.
- [ ] The grid, the Case study and the next Project use that cover; the separate cover component and the transition-name helper are gone.
- [ ] ADR 0006's update paragraph describes the covers sharing one module.
- [ ] No visual change; `check` is green.
