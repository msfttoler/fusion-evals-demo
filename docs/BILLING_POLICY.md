# Contoso Pay — Billing Policy (Finance-approved)

1. **Integer minor units.** All money is stored and computed as integers in the
   currency's minor unit, using the ISO 4217 exponent for that currency.
2. **Cancellation refunds.** A customer is refunded for *unused whole days* of the
   billing period. Days are UTC calendar days. The day of cancellation counts as
   used. `periodEnd` is exclusive.
   `refund = price × unusedDays ÷ periodDays`
3. **Rounding.** Round once, at the final step, half to even ("banker's rounding").
4. **Invoice splits.** Allocated parts must always sum exactly to the invoice total.
   Use the largest-remainder method; ties go to the earliest cost center. Credit
   notes (negative totals) split the same way as their positive counterpart, negated.
   Zero-weight cost centers receive 0. A split with no positive weight is an error.
