import type { Dayjs } from "dayjs";

import type { MonthlyIncome } from "@/components/income/income-trend";
import { findMonth, monthKeyOf, toNumber } from "@/lib/month";
import type { IncomeSource, IncomeTransaction } from "@/types/income";
import type { MonthlyBalance } from "@/types/monthly-balances";

export { findMonth, formatTransactionDay } from "@/lib/month";

/** The six months ending at `month`, oldest first. */
export function sixMonthTrend(
  balances: MonthlyBalance[] | undefined,
  month: Dayjs,
): MonthlyIncome[] {
  return Array.from({ length: 6 }, (_, i) => {
    const m = month.subtract(5 - i, "month");
    return {
      key: m.format("YYYY-MM"),
      label: m.format("MMM"),
      amount: toNumber(findMonth(balances, m)?.totalIncome),
      isCurrent: i === 5,
    };
  });
}

/** True when no month earned less than the one before it. */
export function isRising(trend: MonthlyIncome[]): boolean {
  return trend.every((m, i) => i === 0 || m.amount >= trend[i - 1].amount);
}

/** "↑ 9.1% from October", or undefined when there's no earlier month to compare. */
export function comparisonText(
  current: MonthlyBalance | undefined,
  previous: MonthlyBalance | undefined,
  previousMonth: Dayjs,
): string | undefined {
  const now = toNumber(current?.totalIncome);
  const before = toNumber(previous?.totalIncome);
  if (!current || before <= 0) return undefined;

  const name = previousMonth.format("MMMM");
  const change = ((now - before) / before) * 100;
  if (Math.abs(change) < 0.05) return `Same as ${name}`;
  return `${change > 0 ? "↑" : "↓"} ${Math.abs(change).toFixed(1)}% from ${name}`;
}

export type SourceShare = {
  id: string;
  name: string;
  total: number;
  /** Fraction of the month's income, 0–1. */
  share: number;
};

/**
 * Each source's income in `month`, largest first. Lists every active source,
 * plus inactive ones that still earned something this month.
 */
export function sourceBreakdown(
  sources: IncomeSource[],
  transactions: IncomeTransaction[],
  month: Dayjs,
): SourceShare[] {
  const key = month.format("YYYY-MM");
  const totals = new Map<string, number>();
  for (const t of transactions) {
    if (monthKeyOf(t.transactionDate) !== key) continue;
    totals.set(t.incomeSourceId, (totals.get(t.incomeSourceId) ?? 0) + toNumber(t.amount));
  }
  const monthTotal = [...totals.values()].reduce((sum, v) => sum + v, 0);

  return sources
    .filter((s) => s.isActive || totals.has(s.id))
    .map((s) => {
      const total = totals.get(s.id) ?? 0;
      return {
        id: s.id,
        name: s.name,
        total,
        share: monthTotal > 0 ? total / monthTotal : 0,
      };
    })
    .sort((a, b) => b.total - a.total);
}

/** The Income history's date ranges, relative to the month on screen. */
export const HISTORY_RANGES = [
  { value: "all", label: "All dates" },
  { value: "this-month", label: "This month" },
  { value: "last-3-months", label: "Last 3 months" },
  { value: "this-year", label: "This year" },
] as const;

export type HistoryRange = (typeof HISTORY_RANGES)[number]["value"];

/** Transactions dated within `range`, counting back from `month`. */
export function transactionsInRange(
  transactions: IncomeTransaction[],
  month: Dayjs,
  range: HistoryRange,
): IncomeTransaction[] {
  if (range === "all") return transactions;
  const from =
    range === "this-month"
      ? month
      : range === "last-3-months"
        ? month.subtract(2, "month")
        : month.startOf("year");
  const start = from.format("YYYY-MM");
  const end = month.format("YYYY-MM");
  return transactions.filter((t) => {
    const key = monthKeyOf(t.transactionDate);
    return key >= start && key <= end;
  });
}
