import * as yup from "yup";

import { amountSchema, amountToFormValue } from "@/lib/amount";
import type { SavingsGoal, SavingsGoalBody } from "@/types/savings";

export const goalFormSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Enter a name for this goal")
    .max(60, "Keep it under 60 characters"),
  targetAmount: amountSchema,
  notes: yup.string().trim().max(200, "Keep it under 200 characters").default(""),
});

export type GoalFormValues = yup.InferType<typeof goalFormSchema>;

export function defaultsFor(goal: SavingsGoal | undefined): GoalFormValues {
  return {
    name: goal?.name ?? "",
    targetAmount: goal ? amountToFormValue(goal.targetAmount) : "",
    notes: goal?.notes ?? "",
  };
}

/** Converts form values into the request body the savings API is expected to take. */
export function toSavingsGoalBody(values: GoalFormValues): SavingsGoalBody {
  return {
    name: values.name.trim(),
    targetAmount: Number(values.targetAmount),
    notes: values.notes.trim() || null,
  };
}
