import * as yup from "yup";

/** Same limit the API enforces on `amount` (12 digits, 2 decimals). */
export const MAX_AMOUNT = 9999999999.99;

/** The form field for a rupee amount, holding the raw digits typed, e.g. "12000.5". */
export const amountSchema = yup
  .string()
  .required("Enter an amount greater than ₹0.")
  .test("positive", "Enter an amount greater than ₹0.", (v) => Number(v) > 0)
  .test("max", "Amount is too large", (v) => Number(v) <= MAX_AMOUNT);

/**
 * Keeps only digits and one decimal point, with at most 2 decimals (the API's
 * limit): "₹12,000.505" → "12000.50".
 */
export function sanitizeAmount(text: string): string {
  const [whole = "", ...fraction] = text.replace(/[^\d.]/g, "").split(".");
  const digits = whole.replace(/^0+(?=\d)/, "").slice(0, 10);
  if (fraction.length === 0) return digits;
  return `${digits || "0"}.${fraction.join("").slice(0, 2)}`;
}

/** "12000.5" → "₹12,000.5", keeping a trailing "." while the user types. */
export function displayAmount(raw: string): string {
  if (raw === "") return "";
  const [whole, fraction] = raw.split(".");
  const grouped = Number(whole || "0").toLocaleString("en-IN");
  return `₹${grouped}${fraction !== undefined ? `.${fraction}` : ""}`;
}

/** A stored decimal string as the raw form value: "2450.00" → "2450". */
export const amountToFormValue = (amount: string) => String(Number(amount));
