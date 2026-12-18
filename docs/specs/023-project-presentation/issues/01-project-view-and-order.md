# 01: One display view for a Project, and order decides Featured

**Spec:** [023-project-presentation](../spec.md)

**Blocked by:** 021-02, 021-03

**Status:** resolved

## What to build

A single derivation turns a Project into what the surfaces display: number, type label, Case study meta line, card meta line and links ordered website first, then each GitHub repository with its label. The existing formatters fold into it, and the grid takes Projects or that view instead of keeping a parallel type. The Featured project is the first by order from the ordered list, not an index in markup; the next Project uses the wrap already covered by 021-03. Tests use fixtures for Commercial and Personal Projects, an Employer, a website only, GitHub only and both.

- [x] One derivation produces the display strings and links; the grid no longer declares its own Project-like type.
- [x] A Commercial project shows its badge and Employer; a Personal project shows its badge without one; links put the website first and label each GitHub repository.
- [x] Featured is derived from the ordered list: an unordered list yields the smallest order, not the first array element.
- [x] The next Project keeps the wrap from last to first already tested in 021-03, with no duplicate test.
- [x] Tests cover the fixtures and link order and assert outputs only.
- [x] No copy or layout change; `check` is green.

## Comments

`pnpm check` passed. The built Projects section and all three Case study articles matched the baseline HTML byte for byte, and all three project Open Graph images matched the baseline PNGs.
