import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

const siteModule = new URL("./site.ts", import.meta.url);

for (const [scenario, siteUrl, expected] of [
  ["unset", undefined, "http://localhost:3000/"],
  ["empty", "", "http://localhost:3000/"],
  ["whitespace only", "   ", "http://localhost:3000/"],
  ["configured", "https://example.com", "https://example.com/"],
]) {
  test(`resolves the site URL when NEXT_PUBLIC_SITE_URL is ${scenario}`, () => {
    const env = { ...process.env };
    delete env.NEXT_PUBLIC_SITE_URL;
    if (siteUrl !== undefined) env.NEXT_PUBLIC_SITE_URL = siteUrl;

    const result = spawnSync(
      process.execPath,
      ["--input-type=module", "--eval", "console.log((await import(process.argv[1])).siteUrl.href)", siteModule.href],
      { env, encoding: "utf8" },
    );

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), expected);
  });
}
