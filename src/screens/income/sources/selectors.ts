import { Aire } from "@/constants/theme";
import type { IncomeTransaction } from "@/types/income";

// The API doesn't store a colour per source yet, so dots cycle through the
// palette in the design's order (Salary blue, Freelance coral).
const DOT_COLORS = [Aire.blue, Aire.coral, Aire.green, Aire.lavender];

export function dotColor(index: number): string {
  return DOT_COLORS[index % DOT_COLORS.length];
}

/** Transactions per income source id. */
export function transactionCounts(
  transactions: IncomeTransaction[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const t of transactions) {
    counts.set(t.incomeSourceId, (counts.get(t.incomeSourceId) ?? 0) + 1);
  }
  return counts;
}

export function countLabel(count: number): string {
  return `${count} ${count === 1 ? "transaction" : "transactions"}`;
}

/** Active and inactive items (sources, categories), each in API order. */
export function splitByActive<T extends { isActive: boolean }>(items: T[]) {
  return {
    active: items.filter((i) => i.isActive),
    inactive: items.filter((i) => !i.isActive),
  };
}
