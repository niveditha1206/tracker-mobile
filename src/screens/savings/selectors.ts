import type { Dayjs } from "dayjs";

import { formatINR } from "@/lib/format";
import { monthKeyOf, toNumber } from "@/lib/month";
import type { SavingsContribution, SavingsGoal } from "@/types/savings";

export { formatTransactionDay } from "@/lib/month";

/** Everything set aside so far, across all goals. */
export function totalSaved(contributions: SavingsContribution[]): number {
  return contributions.reduce((sum, c) => sum + toNumber(c.amount), 0);
}

/** The month's contributions, in the order given (latest first from the API). */
export function contributionsInMonth(
  contributions: SavingsContribution[],
  month: Dayjs,
): SavingsContribution[] {
  const key = month.format("YYYY-MM");
  return contributions.filter((c) => monthKeyOf(c.transactionDate) === key);
}

/** "₹30,000 added in November", or a gentle nudge when nothing was added. */
export function addedText(monthTotal: number, month: Dayjs): string {
  const name = month.format("MMMM");
  return monthTotal > 0
    ? `${formatINR(monthTotal)} added in ${name}`
    : `Nothing added in ${name} yet`;
}

export type GoalProgress = SavingsGoal & {
  saved: number;
  target: number;
  /** 0–1, capped at 1 once the target is reached. */
  progress: number;
};

/** Each goal with how much has been saved towards it, in the order given. */
export function goalProgress(
  goals: SavingsGoal[],
  contributions: SavingsContribution[],
): GoalProgress[] {
  const saved = new Map<string, number>();
  for (const c of contributions) {
    saved.set(c.goalId, (saved.get(c.goalId) ?? 0) + toNumber(c.amount));
  }
  return goals.map((g) => {
    const target = toNumber(g.targetAmount);
    const amount = saved.get(g.id) ?? 0;
    return {
      ...g,
      saved: amount,
      target,
      progress: target > 0 ? Math.min(amount / target, 1) : 0,
    };
  });
}
