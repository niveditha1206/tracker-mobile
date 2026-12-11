import dayjs from "dayjs";
import * as yup from "yup";

import { amountSchema, amountToFormValue } from "@/lib/amount";
import { NOT_RECORDED } from "@/screens/expenses/selectors";
import type {
  ExpenseTransaction,
  ExpenseTransactionBody,
} from "@/types/expenses";

/** Picker value meaning "no payment method recorded" (sent as null). */
export const NO_PAYMENT_METHOD = NOT_RECORDED;

export const PAYMENT_METHOD_OPTIONS = [
  { value: "UPI", label: "UPI" },
  { value: "Card", label: "Card" },
  { value: "Cash", label: "Cash" },
  { value: "Net banking", label: "Net banking" },
  { value: NO_PAYMENT_METHOD, label: "Not recorded" },
];

export const expenseFormSchema = yup.object({
  amount: amountSchema,
  transactionDate: yup.date().required("Choose a date"),
  title: yup
    .string()
    .trim()
    .required("Enter a name")
    .max(100, "Keep it under 100 characters"),
  categoryId: yup.string().required("Choose a category"),
  paymentMethod: yup.string().default(NO_PAYMENT_METHOD),
  notes: yup.string().trim().default(""),
});

export type ExpenseFormValues = yup.InferType<typeof expenseFormSchema>;

export function defaultsFor(
  expense: ExpenseTransaction | undefined,
): ExpenseFormValues {
  if (!expense) {
    return {
      amount: "",
      transactionDate: dayjs().startOf("day").toDate(),
      title: "",
      categoryId: "",
      paymentMethod: NO_PAYMENT_METHOD,
      notes: "",
    };
  }
  return {
    amount: amountToFormValue(expense.amount),
    // Stored at UTC midnight: read the calendar day, not the local instant.
    transactionDate: dayjs(expense.transactionDate.slice(0, 10)).toDate(),
    title: expense.title,
    categoryId: expense.categoryId,
    paymentMethod: expense.paymentMethod ?? NO_PAYMENT_METHOD,
    notes: expense.notes ?? "",
  };
}

/** Converts form values into the request body the expense API is expected to take. */
export function toExpenseTransactionBody(
  values: ExpenseFormValues,
): ExpenseTransactionBody {
  return {
    categoryId: values.categoryId,
    amount: Number(values.amount),
    transactionDate: dayjs(values.transactionDate).format("DD-MM-YYYY"),
    title: values.title.trim(),
    paymentMethod:
      values.paymentMethod === NO_PAYMENT_METHOD ? null : values.paymentMethod,
    notes: values.notes.trim() || null,
  };
}
