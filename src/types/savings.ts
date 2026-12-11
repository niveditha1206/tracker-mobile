// Placeholder shapes for the Savings tab, modelled on the income API. Adjust
// to the real responses once the savings endpoints exist.

export interface SavingsGoal {
  id: string;
  /** e.g. "Peace of mind". */
  name: string;
  /** Decimal string, e.g. "300000.00". */
  targetAmount: string;
  /** e.g. "Emergency fund for six months of essentials". */
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Body of POST /api/savings-goals (and PATCH, where every field is optional). */
export interface SavingsGoalBody {
  name: string;
  targetAmount: number;
  notes?: string | null;
}

/** Money set aside towards a goal. Always entered by hand: no automatic transfers. */
export interface SavingsContribution {
  id: string;
  goalId: string;
  /** What the entry is called, e.g. "Monthly contribution". */
  name: string;
  /** Decimal string, e.g. "20000.00". */
  amount: string;
  /** ISO date at UTC midnight, e.g. "2026-11-03T00:00:00.000Z". */
  transactionDate: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  goal: Pick<SavingsGoal, "id" | "name">;
}

/** Body of POST /api/savings-contributions (and PATCH, where every field is optional). */
export interface SavingsContributionBody {
  goalId: string;
  name: string;
  amount: number;
  /** DD-MM-YYYY, like the income API. */
  transactionDate: string;
  notes?: string | null;
}
