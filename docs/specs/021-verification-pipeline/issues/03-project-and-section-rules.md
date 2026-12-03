# 03: The site's rules are testable, and the pipeline tells the truth

**Spec:** [021-verification-pipeline](../spec.md)

**Blocked by:** 02

**Status:** ready-for-agent

## What to build

The Project frontmatter schema, its Commercial/Personal refinements and the uniqueness of slug and order move out of the content-collections config into a module that both the config and the tests import. Uniqueness takes a list of document identities and throws with the offending file names. Tests state the rules for Project frontmatter, numbering, labels, meta lines, link order, the next Project and the Section index and hash predicates. The ticket ends with a verification pass: a deliberately broken Project makes `check` fail with a message naming the files, and the tree is restored.

- [ ] One module holds the frontmatter shape: Commercial requires an Employer and forbids GitHub repositories, Personal forbids an Employer.
- [ ] Uniqueness is callable with a list of identities and throws naming every duplicate file, for both slug and order.
- [ ] The content config imports that module and keeps no second copy of a rule.
- [ ] Tests cover valid input and each invalid case, duplicate slug and order, the number, type label, Case study meta, card meta and link order with a website only, GitHub only and both, the wrap from the last Project to the first, a single Project, and the Section index and hash predicates.
- [ ] Tests assert external behaviour, not private helpers or whole-object snapshots.
- [ ] `check` is green on the clean tree and red on a temporary duplicate-order Project with a message naming both files; the temporary change is removed.
- [ ] No copy, URL, markup or Project order changes.
