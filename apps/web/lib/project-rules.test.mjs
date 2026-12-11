import assert from "node:assert/strict";
import { test } from "node:test";
import {
  findNextProject,
  formatProjectCardMeta,
  formatProjectMeta,
  formatProjectNumber,
  getProjectLinks,
  projectTypeLabel,
} from "./project-rules.ts";

test("numbers a project with two digits", () => {
  assert.equal(formatProjectNumber(1), "[01]");
  assert.equal(formatProjectNumber(12), "[12]");
});

test("labels both kinds of project", () => {
  assert.equal(projectTypeLabel.commercial, "Commercial");
  assert.equal(projectTypeLabel.personal, "Personal");
});

test("states the type and the employer in a case study meta line", () => {
  assert.equal(
    formatProjectMeta({ type: "commercial", employer: "Dominocrm", year: "2024" }),
    "Commercial · Dominocrm · 2024",
  );
  assert.equal(formatProjectMeta({ type: "personal", year: "2026" }), "Personal · 2026");
});

test("states the employer and the year on a card, dropping a missing employer", () => {
  assert.equal(formatProjectCardMeta({ employer: "Dominocrm", year: "2024" }), "Dominocrm · 2024");
  assert.equal(formatProjectCardMeta({ year: "2026" }), "2026");
});

test("puts the website before GitHub repositories", () => {
  const links = getProjectLinks({
    links: {
      website: "https://example.com",
      github: [
        { label: "app", url: "https://github.com/example/app" },
        { label: "api", url: "https://github.com/example/api" },
      ],
    },
  });

  assert.deepEqual(links, [
    { label: "Website", url: "https://example.com" },
    { label: "GitHub — app", url: "https://github.com/example/app" },
    { label: "GitHub — api", url: "https://github.com/example/api" },
  ]);
});

test("lists only the GitHub repositories when there is no website", () => {
  assert.deepEqual(getProjectLinks({ links: { github: [{ label: "app", url: "https://github.com/example/app" }] } }), [
    { label: "GitHub — app", url: "https://github.com/example/app" },
  ]);
});

test("lists only the website when there are no GitHub repositories", () => {
  assert.deepEqual(getProjectLinks({ links: { website: "https://example.com" } }), [
    { label: "Website", url: "https://example.com" },
  ]);
});

test("lists no links when a project has none", () => {
  assert.deepEqual(getProjectLinks({ links: {} }), []);
});

const projects = [
  { slug: "book-tracker", order: 3 },
  { slug: "folio", order: 1 },
  { slug: "domino", order: 2 },
];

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
