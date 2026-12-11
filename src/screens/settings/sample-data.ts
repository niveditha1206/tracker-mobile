// Placeholders until the APIs exist. Income sources are live (GET
// /api/income-sources); everything here is not.

/** Replace with the signed-in user once there's an auth/profile endpoint. */
export const SAMPLE_PROFILE = {
  name: "Aarohi Shah",
  email: "aarohi.shah@gmail.com",
};

/** Replace with the user's saved preferences. */
export const SAMPLE_PREFERENCES = {
  currency: "INR ₹",
  dateFormat: "DD MMM YYYY",
};

/** The Currency menu's choices. */
export const CURRENCIES = [
  { value: "INR ₹", label: "INR ₹" },
  { value: "USD $", label: "USD $" },
  { value: "EUR €", label: "EUR €" },
  { value: "GBP £", label: "GBP £" },
] as const;

/** The Date format menu's choices, as dayjs format strings. */
export const DATE_FORMATS = [
  { value: "DD MMM YYYY", label: "DD MMM YYYY" },
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
  { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
] as const;
