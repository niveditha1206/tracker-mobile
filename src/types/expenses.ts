// Placeholder shapes for the Expenses tab, modelled on the income API. Adjust
// to the real responses once the expense endpoints exist.

export interface ExpenseCategory {
  id: string;
  /** e.g. "Food & dining". */
  name: string;
  /** Inactive categories are hidden from new entries but keep their history. */
  isActive: boolean;
}

export interface ExpenseTransaction {
  id: string;
  categoryId: string;
  /** Decimal string, e.g. "2450.00". */
  amount: string;
  /** ISO date at UTC midnight, e.g. "2026-11-18T00:00:00.000Z". */
  transactionDate: string;
  /** What the money went on, e.g. "Weekly groceries". */
  title: string;
  /** e.g. "UPI" or "Card"; null when not recorded. */
  paymentMethod: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  category: Pick<ExpenseCategory, "id" | "name">;
}

/** Body of POST /api/expense-transactions (and PATCH, where every field is optional). */
export interface ExpenseTransactionBody {
  categoryId: string;
  amount: number;
  /** DD-MM-YYYY, like the income API. */
  transactionDate: string;
  title: string;
  paymentMethod: string | null;
  notes: string | null;
}
