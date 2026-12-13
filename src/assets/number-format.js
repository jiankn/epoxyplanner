export function formatNumber(value, digits = 2, numberLocale = "en-US") {
  if (value !== 0 && Math.abs(value) < 10 ** -digits) {
    return new Intl.NumberFormat(numberLocale, { maximumSignificantDigits: 4 }).format(value);
  }
  return new Intl.NumberFormat(numberLocale, {
    maximumFractionDigits: digits,
    minimumFractionDigits: value !== 0 && Math.abs(value) < 10 ? Math.min(digits, 1) : 0
  }).format(value);
}

export function roundForInput(value) {
  // These values feed subsequent kit ceilings, not just the rendered labels.
  return Number.isFinite(value) ? String(Number(value.toPrecision(15))) : "";
}
