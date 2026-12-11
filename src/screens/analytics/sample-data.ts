import dayjs from "dayjs";

import type { CategoryTotal } from "@/screens/expenses/selectors";
import type { MonthlyBalance } from "@/types/monthly-balances";

import type { PeriodTotals } from "./periods";

// Placeholder data shaped like GET /api/monthly-balances. Income matches the
// Income tab's sample data and October/November expenses match the Expenses
// tab's, so the tabs agree. Replace with the API when the screen is wired up.

export { SAMPLE_EXPENSES } from "@/screens/expenses/sample-data";

/** The month the sample data describes. Use `dayjs()` once data is live. */
export const SAMPLE_MONTH = dayjs("2026-11-01");

const balance = (
  month: string,
  totalIncome: string,
  totalExpenses: string,
  savings: string,
): MonthlyBalance => ({
  id: `balance-${month}`,
  month: `${month}-01T00:00:00.000Z`,
  openingBalance: "0",
  totalIncome,
  totalExpenses,
  savings,
  closingBalance: "0",
});

export const SAMPLE_MONTHLY_BALANCES: MonthlyBalance[] = [
  balance("2026-06", "130000", "62000", "20000"),
  balance("2026-07", "138000", "68000", "22000"),
  balance("2026-08", "142000", "64500", "20000"),
  balance("2026-09", "152000", "70000", "24000"),
  balance("2026-10", "165000", "71250", "25000"),
  balance("2026-11", "180000", "65400", "30000"),
];

// The other periods, with the values from the "Aire · Mobile flows" designs
// (Weekly 114:870, Quarterly 114:994, Yearly 114:1118). Oldest first; the
// last entry is the period on screen. Replace with period totals from the API.

const totals = (
  start: string,
  income: number,
  outflow: number,
  savings = 0,
): PeriodTotals => ({ start, income, outflow, savings });

/** Weeks start on Monday; the 1 Nov salary lands in the week of 26 Oct. */
export const SAMPLE_WEEKLY_TOTALS: PeriodTotals[] = [
  totals("2026-10-12", 4000, 9000),
  totals("2026-10-19", 5000, 15000),
  totals("2026-10-26", 150000, 33000, 25000),
  totals("2026-11-02", 3000, 11000, 20000),
  totals("2026-11-09", 24300, 13000),
  totals("2026-11-16", 30000, 16600, 10000),
];

export const SAMPLE_QUARTERLY_TOTALS: PeriodTotals[] = [
  totals("2025-04-01", 395000, 180000, 50000),
  totals("2025-07-01", 400000, 178000, 52000),
  totals("2025-10-01", 410000, 185000, 55000),
  totals("2026-01-01", 425000, 190000, 58000),
  totals("2026-04-01", 440000, 202000, 63000),
  totals("2026-07-01", 465000, 204000, 72000),
];

export const SAMPLE_YEARLY_TOTALS: PeriodTotals[] = [
  totals("2021-01-01", 1050000, 520000, 120000),
  totals("2022-01-01", 1180000, 560000, 150000),
  totals("2023-01-01", 1300000, 600000, 170000),
  totals("2024-01-01", 1440000, 650000, 195000),
  totals("2025-01-01", 1580000, 706300, 215000),
  totals("2026-01-01", 1785000, 754000, 245000),
];

const spend = (id: string, name: string, total: number): CategoryTotal => ({
  id,
  name,
  total,
});

/** Spending per category for the period on screen, largest first. */
export const SAMPLE_PERIOD_CATEGORIES: Record<
  "weekly" | "quarterly" | "yearly",
  CategoryTotal[]
> = {
  weekly: [
    spend("cat-home", "Home", 5200),
    spend("cat-food", "Food & dining", 4600),
    spend("cat-shopping", "Shopping", 2700),
    spend("cat-transport", "Transport", 2300),
    spend("cat-bills", "Bills", 1800),
  ],
  quarterly: [
    spend("cat-home", "Home", 84000),
    spend("cat-food", "Food & dining", 38400),
    spend("cat-shopping", "Shopping", 31500),
    spend("cat-transport", "Transport", 26100),
    spend("cat-bills", "Bills", 16500),
    spend("cat-health", "Health", 7500),
  ],
  yearly: [
    spend("cat-home", "Home", 308000),
    spend("cat-food", "Food & dining", 146000),
    spend("cat-shopping", "Shopping", 116000),
    spend("cat-transport", "Transport", 96000),
    spend("cat-bills", "Bills", 60000),
    spend("cat-health", "Health", 28000),
  ],
};
