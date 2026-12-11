import type { BreakdownItem } from "@/components/analytics/spending-donut";
import { toNumber } from "@/lib/month";
import {
  categorySegments,
  type CategoryTotal,
} from "@/screens/expenses/selectors";
import type { MonthlyBalance } from "@/types/monthly-balances";

export { findMonth } from "@/lib/month";
export {
  categoryTotals,
  expensesInMonth,
} from "@/screens/expenses/selectors";

/** Income minus expenses for the month. */
export function netCashflow(balance: MonthlyBalance | undefined): number {
  return toNumber(balance?.totalIncome) - toNumber(balance?.totalExpenses);
}

/**
 * Donut segments and legend rows: the four biggest categories, then "Other".
 * Colours come from the Expenses tab so a category looks the same on both.
 */
export function spendingBreakdown(totals: CategoryTotal[]): BreakdownItem[] {
  const names = new Map(totals.map((c) => [c.id, c.name]));
  return categorySegments(totals).map((s) => ({
    ...s,
    name: names.get(s.key) ?? "Other",
  }));
}
