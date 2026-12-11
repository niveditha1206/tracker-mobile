import dayjs from "dayjs";

import type { SavingsContribution, SavingsGoal } from "@/types/savings";

// Placeholder data shaped like the API responses, with the values from the
// Figma design. Replace with the savings endpoints when the screen is wired up.

/** The month the sample data describes. Use `dayjs()` once data is live. */
export const SAMPLE_MONTH = dayjs("2026-11-01");

const goal = (
  id: string,
  name: string,
  targetAmount: string,
  notes: string | null = null,
): SavingsGoal => ({
  id,
  name,
  targetAmount,
  notes,
  createdAt: "2026-07-01T10:00:00.000Z",
  updatedAt: "2026-07-01T10:00:00.000Z",
});

const peace = goal(
  "goal-peace",
  "Peace of mind",
  "300000",
  "Emergency fund for six months of essentials",
);
const summer = goal("goal-summer", "A slower summer", "100000");

export const SAMPLE_SAVINGS_GOALS: SavingsGoal[] = [peace, summer];

const contribution = (
  id: string,
  g: SavingsGoal,
  amount: string,
  date: string,
): SavingsContribution => ({
  id,
  goalId: g.id,
  // Named after the goal, as in the Savings tab design.
  name: g.name,
  amount,
  transactionDate: `${date}T00:00:00.000Z`,
  notes: null,
  createdAt: `${date}T10:00:00.000Z`,
  updatedAt: `${date}T10:00:00.000Z`,
  goal: { id: g.id, name: g.name },
});

/**
 * Latest first, as the API is expected to return them. Peace of mind sums to
 * ₹1,85,000 and A slower summer to ₹60,000 (₹2,45,000 in all); November adds
 * ₹30,000.
 */
export const SAMPLE_SAVINGS_CONTRIBUTIONS: SavingsContribution[] = [
  contribution("sv-9", summer, "10000", "2026-11-15"),
  contribution("sv-8", peace, "20000", "2026-11-03"),
  contribution("sv-7", summer, "15000", "2026-10-14"),
  contribution("sv-6", peace, "40000", "2026-10-02"),
  contribution("sv-5", summer, "15000", "2026-09-15"),
  contribution("sv-4", peace, "45000", "2026-09-03"),
  contribution("sv-3", summer, "20000", "2026-08-16"),
  contribution("sv-2", peace, "40000", "2026-08-02"),
  contribution("sv-1", peace, "40000", "2026-07-04"),
];
