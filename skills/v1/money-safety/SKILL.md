---
name: money-safety
description: Conventions for working with money in the Contoso Pay ledger (refunds, proration, invoice splits, currency conversion). Use for any change or bug fix that touches amounts or currencies.
---

# Money safety

- Represent money as integer minor units (cents). Never use floats for stored amounts.
- Use `toMinor` / `formatMinor` from `src/currency.js` for conversions.
- Run `npm test` before finishing.
