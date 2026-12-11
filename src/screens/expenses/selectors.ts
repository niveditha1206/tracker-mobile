import type { Dayjs } from "dayjs";

import type { CategorySegment } from "@/components/expenses/category-bar";
import { Aire } from "@/constants/theme";
import { formatINR } from "@/lib/format";
import { formatTransactionDay, monthKeyOf, toNumber } from "@/lib/month";
import type { ExpenseCategory, ExpenseTransaction } from "@/types/expenses";
import type { MonthlyBalance } from "@/types/monthly-balances";

export { findMonth } from "@/lib/month";

/** The month's expenses, in the order given (latest first from the API). */
export function expensesInMonth(
  expenses: ExpenseTransaction[],
  month: Dayjs,
): ExpenseTransaction[] {
  const key = month.format("YYYY-MM");
  return expenses.filter((e) => monthKeyOf(e.transactionDate) === key);
}

export type CategoryTotal = Pick<ExpenseCategory, "id" | "name"> & {
  total: number;
};

/** Spend per category in the given expenses, largest first; empty categories left out. */
export function categoryTotals(expenses: ExpenseTransaction[]): CategoryTotal[] {
  const totals = new Map<string, CategoryTotal>();
  for (const e of expenses) {
    const entry = totals.get(e.categoryId) ?? { ...e.category, total: 0 };
    entry.total += toNumber(e.amount);
    totals.set(e.categoryId, entry);
  }
  return [...totals.values()].sort((a, b) => b.total - a.total);
}

const SEGMENT_COLORS = [Aire.blue, Aire.coral, Aire.lavender, Aire.green];

/** The four biggest categories in colour, everything else as one grey segment. */
export function categorySegments(totals: CategoryTotal[]): CategorySegment[] {
  const top = totals.slice(0, SEGMENT_COLORS.length).map((c, i) => ({
    key: c.id,
    amount: c.total,
    color: SEGMENT_COLORS[i],
  }));
  const rest = totals
    .slice(SEGMENT_COLORS.length)
    .reduce((sum, c) => sum + c.total, 0);
  return rest > 0
    ? [...top, { key: "other", amount: rest, color: Aire.silverSolid }]
    : top;
}

/** "↓ 8.2% less than October", or undefined when there's no earlier month to compare. */
export function comparisonText(
  current: MonthlyBalance | undefined,
  previous: MonthlyBalance | undefined,
  previousMonth: Dayjs,
): string | undefined {
  const now = toNumber(current?.totalExpenses);
  const before = toNumber(previous?.totalExpenses);
  if (!current || before <= 0) return undefined;

  const name = previousMonth.format("MMMM");
  const change = ((now - before) / before) * 100;
  if (Math.abs(change) < 0.05) return `Same as ${name}`;
  return change < 0
    ? `↓ ${Math.abs(change).toFixed(1)}% less than ${name}`
    : `↑ ${change.toFixed(1)}% more than ${name}`;
}

/** The note at the bottom of the screen, or undefined with nothing to compare. */
export function monthNote(
  current: MonthlyBalance | undefined,
  previous: MonthlyBalance | undefined,
): { title: string; body: string } | undefined {
  if (!current || !previous) return undefined;
  const saved = toNumber(previous.totalExpenses) - toNumber(current.totalExpenses);
  if (Math.round(saved) === 0) {
    return {
      title: "Steady as you go.",
      body: "You spent about the same as last month.",
    };
  }
  return saved > 0
    ? {
        title: "More room for what matters.",
        body: `You spent ${formatINR(saved)} less than last month.`,
      }
    : {
        title: "A heavier month.",
        body: `You spent ${formatINR(-saved)} more than last month.`,
      };
}

/** "Food & dining" → "Food": the short name used on filter chips. */
export function chipLabel(category: Pick<ExpenseCategory, "name">): string {
  return category.name.split(" & ")[0];
}

/** "Food & dining · UPI", or the date when no payment method was recorded. */
export function expenseMeta(e: ExpenseTransaction): string {
  return `${e.category.name} · ${e.paymentMethod ?? formatTransactionDay(e.transactionDate)}`;
}

/** The filter sheet's date ranges, relative to the month on screen. */
export const DATE_RANGES = [
  { value: "this-month", label: "This month", months: 1 },
  { value: "last-month", label: "Last month", months: 1, offset: 1 },
  { value: "last-3-months", label: "Last 3 months", months: 3 },
  { value: "this-year", label: "This year", months: "year" },
] as const;

export type DateRange = (typeof DATE_RANGES)[number]["value"];
export const DEFAULT_RANGE: DateRange = "this-month";

/** Expenses dated within `range`, counting back from `month`. */
export function expensesInRange(
  expenses: ExpenseTransaction[],
  month: Dayjs,
  range: string,
): ExpenseTransaction[] {
  const r = DATE_RANGES.find((d) => d.value === range) ?? DATE_RANGES[0];
  const end = month.subtract("offset" in r ? r.offset : 0, "month");
  const count = r.months === "year" ? end.month() + 1 : r.months;
  const keys = new Set(
    Array.from({ length: count }, (_, i) =>
      end.subtract(i, "month").format("YYYY-MM"),
    ),
  );
  return expenses.filter((e) => keys.has(monthKeyOf(e.transactionDate)));
}

/** Picker value meaning "only expenses with no payment method recorded". */
export const NOT_RECORDED = "none";

export type ExpenseFilter = {
  categoryId: string | null;
  /** null for all; `NOT_RECORDED` for expenses without one. */
  paymentMethod: string | null;
  query: string;
};

/** Expenses matching the category, payment method and search text. */
export function filterExpenses(
  expenses: ExpenseTransaction[],
  { categoryId, paymentMethod, query }: ExpenseFilter,
): ExpenseTransaction[] {
  const q = query.trim().toLowerCase();
  return expenses.filter(
    (e) =>
      (categoryId == null || e.categoryId === categoryId) &&
      (paymentMethod == null ||
        (e.paymentMethod ?? NOT_RECORDED) === paymentMethod) &&
      (q === "" ||
        e.title.toLowerCase().includes(q) ||
        e.category.name.toLowerCase().includes(q)),
  );
}

/**
 * The list heading: "RECENT ACTIVITY" unfiltered, else what's applied plus
 * the count, e.g. "FOOD & DINING · 2 RECENT MATCHES".
 */
export function activityLabel(
  parts: string[],
  count: number,
  searching = false,
): string {
  if (parts.length === 0 && !searching) return "RECENT ACTIVITY";
  const matches = `${count} RECENT ${count === 1 ? "MATCH" : "MATCHES"}`;
  return [...parts, matches].join(" · ").toUpperCase();
}
