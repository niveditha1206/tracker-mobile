/**
 * Formats a rupee amount with Indian digit grouping, e.g. 180000 → "₹1,80,000"
 * and -5000 → "−₹5,000".
 */
export function formatINR(value: number): string {
  const rounded = Math.round(value);
  // Rounding first keeps tiny negatives (e.g. -0.4) from showing as "−₹0".
  const sign = rounded < 0 ? "−" : "";
  return `${sign}₹${Math.abs(rounded).toLocaleString("en-IN")}`;
}

/** Formats an amount from the API (decimal string), or a dash when it is missing. */
export function formatINRString(value: string | undefined): string {
  if (value == null) return "—";
  const amount = Number(value);
  return Number.isFinite(amount) ? formatINR(amount) : "—";
}
