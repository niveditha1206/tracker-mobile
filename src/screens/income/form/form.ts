import dayjs from "dayjs";
import * as yup from "yup";

import type {
  IncomeTransaction,
  IncomeTransactionBody,
} from "@/types/income";

/** Same limits the API enforces on `amount`. */
const MAX_AMOUNT = 9999999999.99;

export const incomeFormSchema = yup.object({
  /** Raw digits typed by the user, e.g. "12000.5". */
  amount: yup
    .string()
    .required("Enter an amount")
    .test("positive", "Amount must be greater than 0", (v) => Number(v) > 0)
    .test(
      "max",
      "Amount is too large",
      (v) => Number(v) <= MAX_AMOUNT,
    ),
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
    amount: String(Number(transaction.amount)),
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

/**
 * Keeps only digits and one decimal point, with at most 2 decimals (the API's
 * limit): "₹12,000.505" → "12000.50".
 */
export function sanitizeAmount(text: string): string {
  const [whole = "", ...fraction] = text.replace(/[^\d.]/g, "").split(".");
  const digits = whole.replace(/^0+(?=\d)/, "").slice(0, 10);
  if (fraction.length === 0) return digits;
  return `${digits || "0"}.${fraction.join("").slice(0, 2)}`;
}

/** "12000.5" → "₹12,000.5", keeping a trailing "." while the user types. */
export function displayAmount(raw: string): string {
  if (raw === "") return "";
  const [whole, fraction] = raw.split(".");
  const grouped = Number(whole || "0").toLocaleString("en-IN");
  return `₹${grouped}${fraction !== undefined ? `.${fraction}` : ""}`;
}
