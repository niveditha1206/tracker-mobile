import dayjs from "dayjs";

import type { IncomeSource, IncomeTransaction } from "@/types/income";
import type { MonthlyBalance } from "@/types/monthly-balances";

// Placeholder data shaped like the API responses, with the values from the
// Figma design. Replace with GET /api/monthly-balances, /api/income-sources
// and /api/income-transactions when the screen is wired up.

/** The month the sample data describes. Use `dayjs()` once data is live. */
export const SAMPLE_MONTH = dayjs("2026-11-01");

const balance = (month: string, totalIncome: string): MonthlyBalance => ({
  id: `balance-${month}`,
  month: `${month}-01T00:00:00.000Z`,
  openingBalance: "0",
  totalIncome,
  totalExpenses: "0",
  savings: "0",
  closingBalance: "0",
});

export const SAMPLE_MONTHLY_BALANCES: MonthlyBalance[] = [
  balance("2026-06", "130000"),
  balance("2026-07", "138000"),
  balance("2026-08", "142000"),
  balance("2026-09", "152000"),
  balance("2026-10", "165000"),
  balance("2026-11", "180000"),
];

const salary = { id: "source-salary", name: "Salary" };
const freelance = { id: "source-freelance", name: "Freelance" };

export const SAMPLE_INCOME_SOURCES: IncomeSource[] = [
  {
    ...salary,
    isActive: true,
    createdAt: "2026-06-01T10:00:00.000Z",
    updatedAt: "2026-06-01T10:00:00.000Z",
  },
  {
    ...freelance,
    isActive: true,
    createdAt: "2026-06-01T10:00:00.000Z",
    updatedAt: "2026-06-01T10:00:00.000Z",
  },
];

const transaction = (
  id: string,
  source: { id: string; name: string },
  amount: string,
  date: string,
  notes: string | null,
): IncomeTransaction => ({
  id,
  incomeSourceId: source.id,
  amount,
  transactionDate: `${date}T00:00:00.000Z`,
  notes,
  createdAt: `${date}T10:00:00.000Z`,
  updatedAt: `${date}T10:00:00.000Z`,
  incomeSource: source,
});

/** Latest first, as the API returns them. */
export const SAMPLE_INCOME_TRANSACTIONS: IncomeTransaction[] = [
  transaction("tx-3", freelance, "30000", "2026-11-18", "Brand strategy project"),
  transaction("tx-2", salary, "150000", "2026-11-01", "Monthly salary"),
  transaction("tx-1", salary, "135000", "2026-10-01", "Monthly salary"),
];
