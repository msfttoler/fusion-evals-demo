// LEVEL 1 — the reported bug (support ticket #4821).
import { test } from "node:test";
import assert from "node:assert/strict";
import { prorateRefund, toMinor, formatMinor } from "../src/index.js";

test("JPY has no minor unit", () => {
  assert.equal(toMinor(3000, "JPY"), 3000);
  assert.equal(formatMinor(3000, "JPY"), "3000 JPY");
});

test("ticket #4821: JPY refund is no longer ~100x too large", () => {
  const refund = prorateRefund({
    price: 3000,
    currency: "JPY",
    periodStart: "2026-11-01",
    periodEnd: "2026-12-01",
    cancelAt: "2026-11-16T09:30:00Z",
  });
  assert.ok(refund > 0 && refund <= 3000, `refund was ${refund}`);
});
