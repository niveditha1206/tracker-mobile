export interface IncomeSource {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IncomeTransaction {
  id: string;
  incomeSourceId: string;
  /** Decimal string, e.g. "50000.00". */
  amount: string;
  /** ISO date at UTC midnight, e.g. "2026-11-15T00:00:00.000Z". */
  transactionDate: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  incomeSource: Pick<IncomeSource, "id" | "name">;
}

/** Body of POST /api/income-transactions (and PATCH, where every field is optional). */
export interface IncomeTransactionBody {
  incomeSourceId: string;
  amount: number;
  /** DD-MM-YYYY */
  transactionDate: string;
  notes?: string | null;
}
