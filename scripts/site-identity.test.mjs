import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createMetadata, site } from "../apps/web/lib/site.ts";

const output = new URL("../apps/web/.next/server/app/", import.meta.url);
const readRoute = (name) => readFile(new URL(`${name}.body`, output), "utf8");
const readPage = (name) => readFile(new URL(`${name}.html`, output), "utf8");

test("built manifest uses the site URL, name and description", async () => {
  const manifest = JSON.parse(await readRoute("manifest.webmanifest"));
  if (process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
    assert.equal(manifest.start_url, new URL(process.env.NEXT_PUBLIC_SITE_URL.trim()).href);
  }
  assert.equal(manifest.name, site.title);
  assert.equal(manifest.description, site.description);
});

test("built home and not-found pages carry the shared identity", async () => {
  const home = await readPage("index");
  const homeMetadata = createMetadata();
  assert.ok(home.includes(`<title>${homeMetadata.title}</title>`));
  assert.ok(home.includes(`<meta name="description" content="${homeMetadata.description}"/>`));
  assert.ok(home.includes(`>${site.name}</a>`));
  assert.match(home, new RegExp(`© \\d{4} ${site.name}`));
  assert.ok(home.includes("Built with Next.js · Tailwind · Motion · OGL · Lenis"));

  const notFound = await readPage("_not-found");
  const notFoundMetadata = createMetadata({ title: "Page not found" });
  assert.ok(notFound.includes(`<title>${notFoundMetadata.title}</title>`));
  assert.ok(notFound.includes(`<meta name="description" content="${notFoundMetadata.description}"/>`));
});

test("built robots and sitemap use the site URL", async () => {
  const manifest = JSON.parse(await readRoute("manifest.webmanifest"));
  const siteUrl = new URL(manifest.start_url);
  const robots = await readRoute("robots.txt");
  const sitemap = await readRoute("sitemap.xml");
  assert.ok(robots.includes(`Sitemap: ${new URL("/sitemap.xml", siteUrl)}`));
  assert.ok(sitemap.includes(`<loc>${new URL("/", siteUrl)}</loc>`));
  assert.ok(sitemap.includes(`<loc>${new URL("/projects/folio", siteUrl)}</loc>`));
});
