import assert from "node:assert/strict";
import { test } from "node:test";
import { copyrightLine, paletteCustomProperties, resolveSiteUrl, site } from "./site.ts";

for (const [scenario, env, expected] of [
  ["unset", {}, "http://localhost:3000/"],
  ["empty", { NEXT_PUBLIC_SITE_URL: "" }, "http://localhost:3000/"],
  ["whitespace only", { NEXT_PUBLIC_SITE_URL: "   " }, "http://localhost:3000/"],
  ["configured", { NEXT_PUBLIC_SITE_URL: "https://example.com/folio" }, "https://example.com/folio"],
]) {
  test(`resolves the site URL when NEXT_PUBLIC_SITE_URL is ${scenario}`, () => {
    assert.equal(resolveSiteUrl(env).href, expected);
  });
}

test("the site module builds the footer copyright from the site name and a year", () => {
  assert.equal(copyrightLine(2026), "© 2026 Alexei Krivchikov");
});

test("the site module owns the monogram and the palette", () => {
  assert.equal(site.monogram, "AK");
  assert.deepEqual(paletteCustomProperties(), {
    "--background": site.palette.background,
    "--foreground": site.palette.foreground,
    "--muted": site.palette.muted,
    "--dim": site.palette.dim,
    "--accent": site.palette.accent,
    "--accent-from": site.palette.accentFrom,
    "--accent-to": site.palette.accentTo,
    "--border": site.palette.border,
  });
});
