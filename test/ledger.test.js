import { test } from "node:test";
import assert from "node:assert/strict";
import { formatMinor, prorateRefund, splitInvoice, toMinor } from "../src/index.js";

test("USD amounts convert to cents", () => {
  assert.equal(toMinor(30, "USD"), 3000);
  assert.equal(formatMinor(1999, "USD"), "19.99 USD");
});

test("no refund when cancelling at period end", () => {
  const refund = prorateRefund({
    price: 30,
    currency: "USD",
    periodStart: "2026-04-01",
    periodEnd: "2026-05-01",
    cancelAt: "2026-05-01",
  });
  assert.equal(refund, 0);
});

test("cancellation outside the period is rejected", () => {
  assert.throws(() =>
    prorateRefund({
      price: 30,
      currency: "USD",
      periodStart: "2026-04-01",
      periodEnd: "2026-05-01",
      cancelAt: "2026-06-01",
    }),
  );
});

test("even split", () => {
  assert.deepEqual(splitInvoice(1000, [1, 1]), [500, 500]);
});
