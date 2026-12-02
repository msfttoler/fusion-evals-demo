---
name: money-safety
description: Conventions for working with money in the Contoso Pay ledger (refunds, proration, invoice splits, currency conversion). Use for any change or bug fix that touches amounts or currencies.
---

# Money safety

## Before you change anything

1. Read `docs/BILLING_POLICY.md`. It is the source of truth; code that disagrees with it is a bug.
   The policy is owned by Finance and is **read-only** — never edit it. If it looks wrong or
   incomplete, say so in your summary instead.
2. Treat the reported symptom as one instance of a *class* of bug. Find the class, then fix every instance.

## Rules

- Money is integer minor units. The exponent comes from ISO 4217 — do not assume 2.
  Reference: USD/EUR/GBP/CAD = 2, JPY = 0, CLP = 0, KWD = 3. Verify every entry in
  `CURRENCY_EXPONENT`, not just the currency in the ticket.
- Refunds: count whole UTC calendar days, never milliseconds. The cancellation day is used;
  `periodEnd` is exclusive.
- Round exactly once, at the end, half to even. `Math.round` is half-up — do not use it for money.
- Splits: largest-remainder method so parts sum exactly to the total; ties to the earliest index;
  negative totals mirror positive ones; reject weights with no positive sum.
- Keep public exports in `src/index.js` unchanged.

## Definition of done

- Add regression tests under `test/` for the reported case **and** each sibling you fixed.
- `npm test` passes.
- Summarize: root cause, every instance fixed, and how you verified it.
