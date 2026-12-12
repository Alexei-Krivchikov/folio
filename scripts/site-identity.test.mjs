import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { site } from "../apps/web/lib/site.ts";

const output = new URL("../apps/web/.next/server/app/", import.meta.url);
const readRoute = (name) => readFile(new URL(`${name}.body`, output), "utf8");

test("built manifest uses the site URL and description", async () => {
  const manifest = JSON.parse(await readRoute("manifest.webmanifest"));
  assert.equal(manifest.start_url, site.url.href);
  assert.equal(manifest.description, "Frontend developer building a visual chatbot editor and a real-time CRM inbox.");
});

test("built robots and sitemap use the site URL", async () => {
  const robots = await readRoute("robots.txt");
  const sitemap = await readRoute("sitemap.xml");
  assert.ok(robots.includes(`Sitemap: ${new URL("/sitemap.xml", site.url)}`));
  assert.ok(sitemap.includes(`<loc>${new URL("/", site.url)}</loc>`));
  assert.ok(sitemap.includes(`<loc>${new URL("/projects/folio", site.url)}</loc>`));
});
