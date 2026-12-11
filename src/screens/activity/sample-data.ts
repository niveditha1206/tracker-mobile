import dayjs from "dayjs";

// Placeholder data until there's an activity (or transactions) endpoint: the
// Expenses, Income and Savings tabs' sample entries, merged on screen.

export { SAMPLE_EXPENSES } from "@/screens/expenses/sample-data";
export { SAMPLE_INCOME_TRANSACTIONS } from "@/screens/income/sample-data";
export { SAMPLE_SAVINGS_CONTRIBUTIONS } from "@/screens/savings/sample-data";

/** The day the sample data treats as today. Use `dayjs()` once data is live. */
export const SAMPLE_TODAY = dayjs("2026-11-22");
