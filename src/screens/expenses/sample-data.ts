import dayjs from "dayjs";

import type { ExpenseCategory, ExpenseTransaction } from "@/types/expenses";
import type { MonthlyBalance } from "@/types/monthly-balances";

// Placeholder data shaped like the API responses, with the values from the
// Figma design. Replace with GET /api/monthly-balances and the expense
// endpoints when the screen is wired up.

/** The month the sample data describes. Use `dayjs()` once data is live. */
export const SAMPLE_MONTH = dayjs("2026-11-01");

const balance = (month: string, totalExpenses: string): MonthlyBalance => ({
  id: `balance-${month}`,
  month: `${month}-01T00:00:00.000Z`,
  openingBalance: "0",
  totalIncome: "0",
  totalExpenses,
  savings: "0",
  closingBalance: "0",
});

export const SAMPLE_MONTHLY_BALANCES: MonthlyBalance[] = [
  balance("2026-10", "71250"),
  balance("2026-11", "65400"),
];

const category = (
  id: string,
  name: string,
  isActive = true,
): ExpenseCategory => ({ id, name, isActive });

const food = category("cat-food", "Food & dining");
const home = category("cat-home", "Home");
const shopping = category("cat-shopping", "Shopping");
const transport = category("cat-transport", "Transport");
const bills = category("cat-bills", "Bills");
const health = category("cat-health", "Health");

export const SAMPLE_EXPENSE_CATEGORIES: ExpenseCategory[] = [
  food,
  home,
  shopping,
  transport,
  bills,
  health,
  category("cat-travel", "Travel", false),
];

const expense = (
  id: string,
  category: ExpenseCategory,
  title: string,
  amount: string,
  date: string,
  paymentMethod: string | null,
  notes: string | null = null,
): ExpenseTransaction => ({
  id,
  categoryId: category.id,
  amount,
  transactionDate: `${date}T00:00:00.000Z`,
  title,
  paymentMethod,
  notes,
  createdAt: `${date}T10:00:00.000Z`,
  updatedAt: `${date}T10:00:00.000Z`,
  category: { id: category.id, name: category.name },
});

/** Latest first, as the API is expected to return them. Sums to ₹65,400. */
export const SAMPLE_EXPENSES: ExpenseTransaction[] = [
  expense("ex-15", food, "Weekly groceries", "2450", "2026-11-18", "UPI", "Groceries for the week"),
  expense("ex-14", food, "Coffee with Maya", "420", "2026-11-17", "UPI"),
  expense("ex-13", shopping, "Weekend essentials", "3200", "2026-11-16", "Card"),
  expense("ex-12", transport, "Cab home", "680", "2026-11-15", "UPI"),
  expense("ex-11", food, "Lunch orders", "2800", "2026-11-12", "UPI"),
  expense("ex-10", shopping, "Running shoes", "6600", "2026-11-10", "Card"),
  expense("ex-9", transport, "Fuel", "3520", "2026-11-09", "Card"),
  expense("ex-8", food, "Dinner out", "3180", "2026-11-08", "Card"),
  expense("ex-7", transport, "Train tickets", "3000", "2026-11-06", "UPI"),
  expense("ex-6", bills, "Electricity bill", "2500", "2026-11-05", "UPI"),
  expense("ex-5", food, "Groceries", "2950", "2026-11-04", "UPI"),
  expense("ex-4", bills, "Phone & internet", "1600", "2026-11-03", "UPI"),
  expense("ex-3", health, "Gym membership", "2500", "2026-11-03", "Card"),
  expense("ex-2", home, "Apartment rent", "28000", "2026-11-02", null),
  expense("ex-1", bills, "Insurance premium", "2000", "2026-11-01", "Card"),
];
