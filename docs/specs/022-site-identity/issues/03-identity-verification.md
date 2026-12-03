# 03: The site speaks with one name, and the identity is verified

**Spec:** [022-site-identity](../spec.md)

**Blocked by:** 022-01, 022-02

**Status:** ready-for-agent

## What to build

The Header wordmark, the footer name and year, and the 404 title derive from the site module; the footer's Built with line stays as it is. Then verify in the browser at 1440px and 375px that the page, preview cards, manifest, 404, Header and footer all agree, and that the only visible change is the removal of the stale tagline.

- [ ] The Header wordmark, footer name and year, and 404 title read the site module.
- [ ] The Built with line is unchanged.
- [ ] At both widths the Header, footer, 404, manifest and shared preview carry the current name and description.
- [ ] No font, layout or spacing change; no horizontal scroll at 375px.
- [ ] `check` is green on the finished tree.
