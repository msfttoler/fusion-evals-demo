import { toMinor } from "./currency.js";

// Refund owed when a subscription is cancelled mid-period. Returns integer minor units.
export function prorateRefund({ price, currency, periodStart, periodEnd, cancelAt }) {
  const priceMinor = toMinor(price, currency);
  const start = Date.parse(periodStart);
  const end = Date.parse(periodEnd);
  const cancel = Date.parse(cancelAt);

  if (!(start < end) || cancel < start || cancel > end) {
    throw new RangeError("cancelAt must fall inside the billing period");
  }

  const unusedRatio = (end - cancel) / (end - start);
  return Math.round(priceMinor * unusedRatio);
}
