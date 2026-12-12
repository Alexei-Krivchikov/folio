import assert from "node:assert/strict";
import { test } from "node:test";
import { createMetadata } from "./site.ts";

test("home metadata shares the site title and description with social previews", () => {
  const metadata = createMetadata();
  assert.equal(metadata.title, "Alexei Krivchikov — Frontend Developer");
  assert.equal(metadata.description, "Frontend developer building a visual chatbot editor and a real-time CRM inbox.");
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.twitter.title, metadata.title);
  assert.equal(metadata.twitter.description, metadata.description);
});

test("page metadata uses its overrides for the title and social previews", () => {
  const metadata = createMetadata({ title: "A project", description: "A project description" });
  assert.equal(metadata.title, "A project — Alexei Krivchikov");
  assert.equal(metadata.description, "A project description");
  assert.equal(metadata.openGraph.title, metadata.title);
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.twitter.title, metadata.title);
  assert.equal(metadata.twitter.description, metadata.description);
});
