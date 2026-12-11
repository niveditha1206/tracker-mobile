import dayjs from "dayjs";
import * as yup from "yup";

import { amountSchema, amountToFormValue } from "@/lib/amount";

import type {
  IncomeTransaction,
  IncomeTransactionBody,
} from "@/types/income";

export const incomeFormSchema = yup.object({
  amount: amountSchema,
  transactionDate: yup.date().required("Choose a date"),
  incomeSourceId: yup.string().required("Choose an income source"),
  notes: yup.string().trim().default(""),
});

export type IncomeFormValues = yup.InferType<typeof incomeFormSchema>;

export function defaultsFor(
  transaction: IncomeTransaction | undefined,
): IncomeFormValues {
  if (!transaction) {
    return {
      amount: "",
      transactionDate: dayjs().startOf("day").toDate(),
      incomeSourceId: "",
      notes: "",
    };
  }
  return {
    amount: amountToFormValue(transaction.amount),
    // Stored at UTC midnight: read the calendar day, not the local instant.
    transactionDate: dayjs(transaction.transactionDate.slice(0, 10)).toDate(),
    incomeSourceId: transaction.incomeSourceId,
    notes: transaction.notes ?? "",
  };
}

/** Converts form values into the request body the income-transactions API expects. */
export function toIncomeTransactionBody(
  values: IncomeFormValues,
): IncomeTransactionBody {
  return {
    incomeSourceId: values.incomeSourceId,
    amount: Number(values.amount),
    transactionDate: dayjs(values.transactionDate).format("DD-MM-YYYY"),
    notes: values.notes.trim() || null,
  };
}

