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

/**
 * Short rupee amount for chart labels, in Indian units as in the designs:
 * 465000 → "₹4.65L", 180000 → "₹1.8L", 30000 → "₹30k", 12500000 → "₹1.25Cr".
 */
export function formatINRCompact(value: number): string {
  const sign = value < 0 ? "−" : "";
  const abs = Math.abs(value);
  const units: [number, string, number][] = [
    [1e7, "Cr", 2],
    [1e5, "L", 2],
    [1e3, "k", 1],
  ];
  for (const [size, suffix, decimals] of units) {
    if (abs >= size) {
      // Trailing zeros dropped: ₹2L, not ₹2.00L.
      const short = (abs / size).toFixed(decimals).replace(/\.?0+$/, "");
      return `${sign}₹${short}${suffix}`;
    }
  }
  return formatINR(value);
}
