import assert from "node:assert/strict";
import { test } from "node:test";
import { SECTION_WIDTH, widenSection } from "./mimic-section.ts";

test("widens a root drawn narrower than a desktop window", () => {
  const out = widenSection('<div class="kit" style="display:flex;width:1200px;background:#fff"><p style="width:300px"></p></div>');
  assert.match(out, /^<div class="kit" style="display:flex;width:1440px;background:#fff">/);
  assert.match(out, /<p style="width:300px">/);
});

test("adds a width when the root has none in pixels", () => {
  assert.match(widenSection('<div class="kit" style="display:flex;width:100%">x</div>'), /style="width:1440px;display:flex;width:100%"/);
  assert.match(widenSection('<div class="kit" style="display:flex">x</div>'), /style="width:1440px;display:flex"/);
});

test("keeps a root that is already wide enough", () => {
  const wide = '<div class="kit" style="width: 1600px">x</div>';
  assert.equal(widenSection(wide), wide);
  assert.equal(widenSection(`<div style="width:${SECTION_WIDTH}px">x</div>`), `<div style="width:${SECTION_WIDTH}px">x</div>`);
});

test("leaves html without a styled root alone", () => {
  assert.equal(widenSection("<span>x</span>"), "<span>x</span>");
});
