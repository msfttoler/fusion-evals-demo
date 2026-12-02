// Split an invoice total (integer minor units) across cost centers by weight.
export function splitInvoice(totalMinor, weights) {
  const weightSum = weights.reduce((sum, w) => sum + w, 0);
  return weights.map((w) => Math.round((totalMinor * w) / weightSum));
}
