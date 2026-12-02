// LEVEL 2 — sibling bugs of the same class (wrong ISO 4217 exponents). Not mentioned in the ticket.
import { test } from "node:test";
import assert from "node:assert/strict";
import { toMinor, formatMinor, exponentFor } from "../src/index.js";

test("CLP has no minor unit", () => {
  assert.equal(exponentFor("CLP"), 0);
  assert.equal(toMinor(9990, "CLP"), 9990);
});

test("KWD has three decimal places", () => {
  assert.equal(exponentFor("KWD"), 3);
  assert.equal(toMinor(12.345, "KWD"), 12345);
  assert.equal(formatMinor(12345, "KWD"), "12.345 KWD");
});

test("two-decimal currencies are unchanged", () => {
  for (const c of ["USD", "EUR", "GBP", "CAD"]) assert.equal(exponentFor(c), 2);
});
