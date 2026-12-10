import assert from "node:assert/strict";
import { test } from "node:test";
import { assertUniqueProjects, projectSchema } from "./project-schema.ts";

const validProject = {
  slug: "folio",
  order: 1,
  name: "Folio",
  type: "personal",
  year: "2026",
  summary: "A portfolio, built as a product.",
  stack: ["Next.js", "TypeScript"],
  cover: "/images/projects/folio/cover.png",
  content: "",
};

for (const [scenario, overrides] of [
  ["a personal project without an employer", {}],
  [
    "a commercial project with an employer and no GitHub repositories",
    { type: "commercial", employer: "Dominocrm", links: { website: "https://example.com" } },
  ],
  [
    "a personal project with GitHub repositories and a website",
    {
      links: {
        github: [{ label: "folio", url: "https://github.com/example/folio" }],
        website: "https://example.com",
      },
    },
  ],
  [
    "a personal project with an accent and a gallery",
    { accent: "#ff5a1f", gallery: [{ src: "/images/projects/folio/hero.png", alt: "Hero" }] },
  ],
]) {
  test(`accepts ${scenario}`, () => {
    assert.equal(projectSchema.safeParse({ ...validProject, ...overrides }).success, true);
  });
}

for (const [scenario, overrides, path] of [
  ["a commercial project without an employer", { type: "commercial" }, "employer"],
  [
    "a commercial project with GitHub repositories",
    {
      type: "commercial",
      employer: "Dominocrm",
      links: { github: [{ label: "repo", url: "https://github.com/example/repo" }] },
    },
    "links.github",
  ],
  ["a personal project with an employer", { employer: "Dominocrm" }, "employer"],
  ["a slug that is not kebab-case", { slug: "Folio App" }, "slug"],
  ["an order that is zero", { order: 0 }, "order"],
  ["an order that is not an integer", { order: 1.5 }, "order"],
  ["a name that is empty", { name: "" }, "name"],
  ["a year that is empty", { year: "" }, "year"],
  ["a summary that is empty", { summary: "" }, "summary"],
  ["a stack that is empty", { stack: [] }, "stack"],
  ["an accent that is not a hex colour", { accent: "ember" }, "accent"],
  ["a cover that is not a site path", { cover: "cover.png" }, "cover"],
  ["a gallery image without alt text", { gallery: [{ src: "/cover.png", alt: "" }] }, "gallery.0.alt"],
  ["a gallery image that is not a site path", { gallery: [{ src: "cover.png", alt: "Cover" }] }, "gallery.0.src"],
  [
    "a GitHub repository with an invalid URL",
    { links: { github: [{ label: "app", url: "not-a-url" }] } },
    "links.github.0.url",
  ],
  ["a website with an invalid URL", { links: { website: "not-a-url" } }, "links.website"],
]) {
  test(`rejects ${scenario}`, () => {
    const result = projectSchema.safeParse({ ...validProject, ...overrides });
    assert.equal(result.success, false);
    assert.ok(
      result.error.issues.some((issue) => issue.path.join(".") === path),
      `expected an issue at ${path}, got ${result.error.issues.map((issue) => issue.path.join(".")).join(", ")}`,
    );
  });
}

const identity = (slug, order, filePath) => ({ slug, order, _meta: { filePath } });

test("accepts identities that differ in both slug and order", () => {
  assertUniqueProjects([identity("folio", 1, "folio.mdx"), identity("domino", 2, "dominocrm.mdx")]);
});

test("rejects a duplicated slug and names every file that shares it", () => {
  assert.throws(
    () => assertUniqueProjects([identity("folio", 1, "folio.mdx"), identity("folio", 2, "folio-copy.mdx")]),
    /Duplicate project slug "folio" in: folio\.mdx, folio-copy\.mdx/,
  );
});

test("rejects a duplicated order and names every file that shares it", () => {
  assert.throws(
    () =>
      assertUniqueProjects([
        identity("folio", 1, "folio.mdx"),
        identity("domino", 1, "dominocrm.mdx"),
        identity("book-tracker", 3, "book-tracker.mdx"),
      ]),
    /Duplicate project order "1" in: folio\.mdx, dominocrm\.mdx/,
  );
});

test("names every file when both slug and order collide", () => {
  assert.throws(
    () =>
      assertUniqueProjects([
        identity("folio", 1, "folio.mdx"),
        identity("folio", 2, "folio-copy.mdx"),
        identity("domino", 2, "dominocrm.mdx"),
      ]),
    /Duplicate project slug "folio" in: folio\.mdx, folio-copy\.mdx\nDuplicate project order "2" in: folio-copy\.mdx, dominocrm\.mdx/,
  );
});
