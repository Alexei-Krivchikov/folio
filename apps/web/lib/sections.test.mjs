import assert from "node:assert/strict";
import { test } from "node:test";
import { isNavSectionId, isSectionHash, NAV_SECTION_IDS, sectionIndex } from "./sections.ts";

test("keeps the hero out of the navigation sections", () => {
  assert.deepEqual(NAV_SECTION_IDS, ["projects", "about", "experience", "contact"]);
});

test("indexes a navigation section within all of them", () => {
  assert.equal(sectionIndex("projects"), "[ 01 / 04 ]");
  assert.equal(sectionIndex("about"), "[ 02 / 04 ]");
  assert.equal(sectionIndex("experience"), "[ 03 / 04 ]");
  assert.equal(sectionIndex("contact"), "[ 04 / 04 ]");
});

test("recognises the hash of every section, the hero included", () => {
  for (const id of ["hero", "projects", "about", "experience", "contact"]) {
    assert.equal(isSectionHash(`#${id}`), true, id);
  }
});

test("rejects a hash that names no section", () => {
  assert.equal(isSectionHash("#missing"), false);
  assert.equal(isSectionHash("projects"), false);
  assert.equal(isSectionHash(""), false);
});

test("recognises the id of a navigation section", () => {
  assert.equal(isNavSectionId("contact"), true);
  assert.equal(isNavSectionId("hero"), false);
  assert.equal(isNavSectionId("missing"), false);
});
