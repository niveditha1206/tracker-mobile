import dayjs, { type Dayjs } from "dayjs";

import type { ComparisonRow } from "@/components/analytics/comparison-bars";
import { Aire } from "@/constants/theme";
import { monthKeyOf, toNumber } from "@/lib/month";
import type { MonthlyBalance } from "@/types/monthly-balances";

import { netCashflow, type spendingBreakdown } from "../selectors";

export {
  categoryTotals,
  expensesInMonth,
  findMonth,
  spendingBreakdown,
} from "../selectors";

/** Every month with a balance, latest first, for the month picker. */
export function monthOptions(
  balances: MonthlyBalance[],
): { value: string; label: string }[] {
  return [...new Set(balances.map((b) => monthKeyOf(b.month)))]
    .sort()
    .reverse()
    .map((key) => ({
      value: key,
      label: dayjs(`${key}-01`).format("MMMM YYYY"),
    }));
}

/** "A stronger month." and what it's measured against, by net cashflow. */
export function headline(
  current: MonthlyBalance | undefined,
  previous: MonthlyBalance | undefined,
  previousMonth: Dayjs,
): { title: string; subtitle: string } {
  if (!current) {
    return {
      title: "Nothing recorded yet.",
      subtitle: "Add income or expenses to see this month's report.",
    };
  }
  if (!previous) {
    return {
      title: "Your month in review.",
      subtitle: "There's no earlier month to compare with yet.",
    };
  }
  const subtitle = `Compared with ${previousMonth.format("MMMM YYYY")}`;
  const diff = netCashflow(current) - netCashflow(previous);
  if (Math.round(diff) === 0) return { title: "A steady month.", subtitle };
  return diff > 0
    ? { title: "A stronger month.", subtitle }
    : { title: "A tighter month.", subtitle };
}

/** Income, expenses and savings for the month, each with last month's value. */
export function comparisonRows(
  current: MonthlyBalance | undefined,
  previous: MonthlyBalance | undefined,
): ComparisonRow[] {
  const row = (
    key: "totalIncome" | "totalExpenses" | "savings",
    label: string,
    color: string,
  ): ComparisonRow => ({
    key,
    label,
    color,
    amount: toNumber(current?.[key]),
    previous: previous ? toNumber(previous[key]) : undefined,
  });
  return [
    row("totalIncome", "Income", Aire.green),
    row("totalExpenses", "Expenses", Aire.coral),
    row("savings", "Saved", Aire.lavender),
  ];
}

/** Each category's share of the month's spending, e.g. "42.8%". */
export function categoryShares(
  breakdown: ReturnType<typeof spendingBreakdown>,
): { key: string; name: string; share: string }[] {
  const total = breakdown.reduce((sum, c) => sum + c.amount, 0);
  if (total <= 0) return [];
  return breakdown.map((c) => ({
    key: c.key,
    name: c.name,
    share: `${((c.amount / total) * 100).toFixed(1)}%`,
  }));
}
