import { strict as assert } from "node:assert";
import { test } from "node:test";
import { CONTENT } from "./content";

test("the site supports Arabic and English", () => {
  assert.deepEqual(Object.keys(CONTENT).sort(), ["ar", "en"]);
});
test("each language has the correct reading direction", () => {
  assert.equal(CONTENT.ar.dir, "rtl");
  assert.equal(CONTENT.en.dir, "ltr");
});
