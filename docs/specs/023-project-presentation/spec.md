# Spec 023 — Project presentation: one cover, one derived view

Status: Ready

## Problem Statement

The cover of a Project is rendered twice — inline in the grid and through a component in the Case study and the "Next project" block — and the two copies have already diverged. The `sizes` string is written twice, character for character. The View transition name has to be remembered at four call sites, and forgetting one makes the morph disappear without an error. The grid builds its own card type by hand, duplicating the Project type, and "Featured project", a term the glossary defines by order, exists only as "the card at index zero" in markup.

## Solution

A single cover module renders every cover, chooses its `sizes`, priority and transition name from a variant (card, featured card, Case study, next) and wraps it in the View transition itself. A single derivation turns a Project into what the surfaces display — number, type label, meta line, card meta and links — so the grid no longer keeps a parallel type. "Featured" becomes a function of the ordered Project list rather than a position in markup.

## User Stories

1. As the author of a Case study, I want a new Project to appear with the right number, type and meta without touching the grid, so that adding one is one file.
2. As the owner, I want reordering Projects to change which one is featured, so that the glossary rule holds.
3. As a visitor on the last Project, I want "Next project" to wrap to the first, so that browsing never dead-ends.
4. As a recruiter, I want the Commercial/Personal badge and the meta line to follow one rule, so that two Projects of the same kind read the same.
5. As a visitor, I want the website link first and each GitHub repository labelled, so that the important link is not buried.
6. As a visitor, I want the card cover to morph into the Case study cover, so that navigation stays continuous.
7. As a developer, I want the transition name owned by the cover, so that a new call site cannot silently lose it.
8. As a developer, I want the cover's `sizes`, ratio and priority decided in one place, so that a new surface does not invent its own.
9. As a reviewer, I want the Project formatters under test, so that a formatting change is visible in the diff.
10. As the owner, I want the three covers to look exactly as they do today, so that this refactor is invisible.

## Implementation Decisions

- A single derivation takes a Project and returns its display view: number, type label, meta line for the Case study, meta line for the card, and links ordered website first and then GitHub. The existing formatters become internal to it or fold into it.
- "Featured" is a function of the ordered list: the first Project by order, not by name. The grid compares against it instead of an index.
- One cover module owns all four surfaces through a variant: card, featured card, Case study and next. It decides the aspect ratio, object position, image quality, priority, `sizes` and the transition name, and it applies the View transition wrapper. Callers pass a Project and a variant.
- The grid takes Projects (or the display view) and drops its bespoke card type.
- Surfaces stop importing the transition-name helper; the name stays inside the cover module.
- The MDX components map, the gallery and the frontmatter schema are untouched.
- No visual change. ADR 0006's update paragraph is amended to describe the covers now sharing one module.

## Testing Decisions

- The display view on fixtures: a Commercial project with an Employer, a Personal one, a project with a website only, with GitHub only, with both; the link order.
- Featured: an unordered list yields the smallest order, not the first array element.
- Next project wraps from the last to the first, and a single Project yields none.
- Prior art: the `node:test` files from spec 021.
- Card and Case study appearance is verified in the browser at the sizes the layout really uses, not in a test.

## Out of Scope

- New frontmatter fields, gallery layout, Open Graph image layout.
- The home-page Project section's copy or grid design.
- Anything in the Lab or the phase-2 backlog.
