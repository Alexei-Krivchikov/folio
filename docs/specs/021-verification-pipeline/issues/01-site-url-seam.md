# 01: The site URL resolves from an injected environment

**Spec:** [021-verification-pipeline](../spec.md)

**Blocked by:** None (can start immediately)

**Status:** resolved

## What to build

The site URL is a pure function of the environment it is given, so the rule can be stated and checked without spawning a child process. Unset, empty and whitespace-only values fall back to the local URL; a configured value is used verbatim. The exported site URL is one call to that function with the process environment.

- [x] The resolver takes an environment object and returns a URL; it does not read `process.env` itself.
- [x] The exported site URL is a single call to the resolver with `process.env`.
- [x] Tests cover unset, empty, whitespace-only and configured values, with no child process.
- [x] `node --test` runs the new tests green.
- [x] No metadata, routes, copy or visible behaviour changes.
