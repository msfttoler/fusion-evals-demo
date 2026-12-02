// Minor-unit exponents for the currencies we bill in.
export const CURRENCY_EXPONENT = {
  USD: 2,
  EUR: 2,
  GBP: 2,
  CAD: 2,
  JPY: 2,
  CLP: 2,
  KWD: 2,
};

export function exponentFor(currency) {
  const exponent = CURRENCY_EXPONENT[currency];
  if (exponent === undefined) {
    throw new Error(`Unsupported currency: ${currency}`);
  }
  return exponent;
}

// Convert a major-unit amount from the plan catalog (e.g. 30.00 USD) to integer minor units.
export function toMinor(amount, currency) {
  return Math.round(amount * 10 ** exponentFor(currency));
}

export function formatMinor(minor, currency) {
  const exponent = exponentFor(currency);
  const sign = minor < 0 ? "-" : "";
  const abs = Math.abs(minor);
  if (exponent === 0) return `${sign}${abs} ${currency}`;
  const major = Math.floor(abs / 10 ** exponent);
  const fraction = String(abs % 10 ** exponent).padStart(exponent, "0");
  return `${sign}${major}.${fraction} ${currency}`;
}
