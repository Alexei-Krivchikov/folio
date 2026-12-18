import assert from "node:assert/strict";
import { test } from "node:test";
import { deriveProjectDisplay, findFeaturedProject, findNextProject } from "./project-rules.ts";

const project = {
  slug: "example",
  name: "Example",
  summary: "A project for the portfolio.",
  stack: ["TypeScript"],
  cover: "/projects/example/cover.png",
};

const personalProject = { ...project, order: 12, type: "personal", year: "2026", links: {} };

test("derives the Commercial display with an Employer and a website", () => {
  const { card, caseStudy } = deriveProjectDisplay({
    ...project,
    order: 1,
    type: "commercial",
    employer: "Anthill",
    year: "2024",
    links: { website: "https://example.com" },
  });

  assert.equal(card.number, "[01]");
  assert.equal(card.typeLabel, "Commercial");
  assert.equal(caseStudy.meta, "Commercial · Anthill · 2024");
  assert.equal(card.meta, "Anthill · 2024");
  assert.deepEqual(caseStudy.links, [{ label: "Website", url: "https://example.com" }]);
});

test("derives the Personal display without an Employer or links", () => {
  const { card, caseStudy } = deriveProjectDisplay(personalProject);
  assert.equal(card.number, "[12]");
  assert.equal(card.typeLabel, "Personal");
  assert.equal(caseStudy.meta, "Personal · 2026");
  assert.equal(card.meta, "2026");
  assert.deepEqual(caseStudy.links, []);
});

test("puts the website before individually labelled GitHub repositories", () => {
  const { caseStudy } = deriveProjectDisplay({
    ...personalProject,
    links: {
      website: "https://example.com",
      github: [
        { label: "app", url: "https://github.com/example/app" },
        { label: "api", url: "https://github.com/example/api" },
      ],
    },
  });

  assert.deepEqual(caseStudy.links, [
    { label: "Website", url: "https://example.com" },
    { label: "GitHub — app", url: "https://github.com/example/app" },
    { label: "GitHub — api", url: "https://github.com/example/api" },
  ]);
});

test("lists only the GitHub repositories when there is no website", () => {
  const { caseStudy } = deriveProjectDisplay({
    ...personalProject,
    links: { github: [{ label: "app", url: "https://github.com/example/app" }] },
  });
  assert.deepEqual(caseStudy.links, [{ label: "GitHub — app", url: "https://github.com/example/app" }]);
});

const projects = [
  { slug: "book-tracker", order: 3 },
  { slug: "folio", order: 1 },
  { slug: "domino", order: 2 },
];

test("features the project with the smallest order in an unordered list", () => {
  assert.equal(findFeaturedProject(projects)?.slug, "folio");
});

test("picks the next project in order", () => {
  assert.equal(findNextProject(projects, "folio")?.slug, "domino");
  assert.equal(findNextProject(projects, "domino")?.slug, "book-tracker");
});

test("wraps from the last project to the first", () => {
  assert.equal(findNextProject(projects, "book-tracker")?.slug, "folio");
});

test("finds no next project for a single project", () => {
  assert.equal(findNextProject([{ slug: "folio", order: 1 }], "folio"), undefined);
});

test("finds no next project for an unknown slug", () => {
  assert.equal(findNextProject(projects, "missing"), undefined);
});
