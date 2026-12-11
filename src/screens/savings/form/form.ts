import dayjs from "dayjs";
import * as yup from "yup";

import { amountSchema, amountToFormValue } from "@/lib/amount";
import type {
  SavingsContribution,
  SavingsContributionBody,
} from "@/types/savings";

export const savingsFormSchema = yup.object({
  amount: amountSchema,
  name: yup
    .string()
    .trim()
    .required("Enter a name")
    .max(100, "Keep it under 100 characters"),
  transactionDate: yup.date().required("Choose a date"),
  goalId: yup.string().required("Choose what it's for"),
  notes: yup.string().trim().default(""),
});

export type SavingsFormValues = yup.InferType<typeof savingsFormSchema>;

export function defaultsFor(
  contribution: SavingsContribution | undefined,
): SavingsFormValues {
  if (!contribution) {
    return {
      amount: "",
      name: "",
      transactionDate: dayjs().startOf("day").toDate(),
      goalId: "",
      notes: "",
    };
  }
  return {
    amount: amountToFormValue(contribution.amount),
    name: contribution.name,
    // Stored at UTC midnight: read the calendar day, not the local instant.
    transactionDate: dayjs(contribution.transactionDate.slice(0, 10)).toDate(),
    goalId: contribution.goalId,
    notes: contribution.notes ?? "",
  };
}

/** Converts form values into the request body the savings API is expected to take. */
export function toSavingsContributionBody(
  values: SavingsFormValues,
): SavingsContributionBody {
  return {
    goalId: values.goalId,
    name: values.name.trim(),
    amount: Number(values.amount),
    transactionDate: dayjs(values.transactionDate).format("DD-MM-YYYY"),
    notes: values.notes.trim() || null,
  };
}
