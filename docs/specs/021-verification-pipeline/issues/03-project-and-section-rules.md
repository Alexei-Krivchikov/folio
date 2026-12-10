# 03: The site's rules are testable, and the pipeline tells the truth

**Spec:** [021-verification-pipeline](../spec.md)

**Blocked by:** 02

**Status:** resolved

## What to build

The Project frontmatter schema, its Commercial/Personal refinements and the uniqueness of slug and order move out of the content-collections config into a module that both the config and the tests import. Uniqueness takes a list of document identities and throws with the offending file names. Tests state the rules for Project frontmatter, numbering, labels, meta lines, link order, the next Project and the Section index and hash predicates. The ticket ends with a verification pass: a deliberately broken Project makes `check` fail with a message naming the files, and the tree is restored.

- [x] One module holds the frontmatter shape: Commercial requires an Employer and forbids GitHub repositories, Personal forbids an Employer.
- [x] Uniqueness is callable with a list of identities and throws naming every duplicate file, for both slug and order.
- [x] The content config imports that module and keeps no second copy of a rule.
- [x] Tests cover valid input and each invalid case, duplicate slug and order, the number, type label, Case study meta, card meta and link order with a website only, GitHub only and both, the wrap from the last Project to the first, a single Project, and the Section index and hash predicates.
- [x] Tests assert external behaviour, not private helpers or whole-object snapshots.
- [x] `check` is green on the clean tree and red on a temporary duplicate-order Project with a message naming both files; the temporary change is removed.
- [x] No copy, URL, markup or Project order changes.

## Comments

`apps/web/lib/project-schema.ts` holds `projectSchema` and `assertUniqueProjects(documents)`, and `apps/web/content-collections.ts` imports both, keeping only the MDX and image work in its transform. The presentation rules — sorting, the next Project, the number, the labels, the meta lines and the link order — moved to `apps/web/lib/project-rules.ts`, which imports nothing from `content-collections`, so a test can call it; `apps/web/lib/projects.ts` stays the data-facing surface and re-exports them.

Three test files next to the rules: `project-schema.test.mjs`, `project-rules.test.mjs` and `sections.test.mjs`. The workspace test run counts 45 tests.

Verification pass: on the clean tree `pnpm check` was green. Setting `order: 1` on `content/projects/book-tracker.mdx` made `pnpm check` fail with `Duplicate project order "1" in: book-tracker.mdx, dominocrm.mdx`; the file was restored to `order: 2` and `pnpm check` went green again.
