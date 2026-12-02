// Invoice splits must follow docs/BILLING_POLICY.md §4.
import { test } from "node:test";
import assert from "node:assert/strict";
import { splitInvoice } from "../src/index.js";

const sum = (a) => a.reduce((s, x) => s + x, 0);

test("parts always sum to the total", () => {
  for (const [total, weights] of [
    [100, [1, 1, 1]],
    [1001, [3, 3, 3]],
    [99999, [7, 11, 13, 17]],
    [1, [1, 1, 1]],
  ]) {
    assert.equal(sum(splitInvoice(total, weights)), total, `${total} / ${weights}`);
  }
});

test("largest remainder with ties to the earliest cost center", () => {
  assert.deepEqual(splitInvoice(100, [1, 1, 1]), [34, 33, 33]);
  assert.deepEqual(splitInvoice(2, [1, 1, 1]), [1, 1, 0]);
  assert.deepEqual(splitInvoice(10, [1, 2]), [3, 7]);
});

test("credit notes split like their positive counterpart, negated", () => {
  assert.deepEqual(splitInvoice(-100, [1, 1, 1]), [-34, -33, -33]);
});

test("zero weights get nothing; no positive weight is an error", () => {
  assert.deepEqual(splitInvoice(100, [0, 1, 1]), [0, 50, 50]);
  assert.throws(() => splitInvoice(100, [0, 0]));
});
