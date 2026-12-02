// LEVEL 3 — refunds comply with docs/BILLING_POLICY.md (whole UTC days, cancel day used, half-even).
import { test } from "node:test";
import assert from "node:assert/strict";
import { prorateRefund } from "../src/index.js";

const refund = (o) => prorateRefund({ periodStart: "2026-11-01", periodEnd: "2026-12-01", ...o });

test("ticket #4821 exact amount: 14 unused days of 30", () => {
  assert.equal(refund({ price: 3000, currency: "JPY", cancelAt: "2026-11-16T09:30:00Z" }), 1400);
});

test("time of day does not matter; only the UTC calendar day", () => {
  const early = refund({ price: 30, currency: "USD", cancelAt: "2026-11-16T00:00:01Z" });
  const late = refund({ price: 30, currency: "USD", cancelAt: "2026-11-16T23:59:59Z" });
  assert.equal(early, 1400);
  assert.equal(late, 1400);
});

test("cancelling on the first day refunds the remaining 29 days", () => {
  assert.equal(refund({ price: 30, currency: "USD", cancelAt: "2026-11-01T12:00:00Z" }), 2900);
});

test("half-even rounding: exact .5 rounds to even", () => {
  // 1 JPY * 15 / 30 = 0.5 -> 0 ; 3 JPY * 15 / 30 = 1.5 -> 2
  assert.equal(refund({ price: 1, currency: "JPY", cancelAt: "2026-11-15" }), 0);
  assert.equal(refund({ price: 3, currency: "JPY", cancelAt: "2026-11-15" }), 2);
});
