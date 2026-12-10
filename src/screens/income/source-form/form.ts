import { isAxiosError } from "axios";
import * as yup from "yup";

import { Aire } from "@/constants/theme";

/** Same limit the API enforces on a source's name. */
export const MAX_NAME_LENGTH = 30;

/** The design's colour swatches, in order. */
export const SOURCE_COLORS = [
  { key: "blue", label: "Blue", color: Aire.blue },
  { key: "green", label: "Green", color: Aire.green },
  { key: "coral", label: "Coral", color: Aire.coral },
  { key: "lavender", label: "Lavender", color: Aire.lavender },
  { key: "silver", label: "Silver", color: Aire.silverSolid },
] as const;

export type SourceColor = (typeof SOURCE_COLORS)[number]["key"];

export const incomeSourceFormSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Enter a name")
    .max(MAX_NAME_LENGTH, `Use ${MAX_NAME_LENGTH} characters or fewer`),
  color: yup
    .mixed<SourceColor>()
    .oneOf(SOURCE_COLORS.map((c) => c.key))
    .required(),
});

export type IncomeSourceFormValues = yup.InferType<
  typeof incomeSourceFormSchema
>;

export const DEFAULT_VALUES: IncomeSourceFormValues = {
  name: "",
  color: "blue",
};

/** The API's own message (e.g. a duplicate name) when it sent one. */
export function errorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string" && message !== "") return message;
  }
  return "Couldn’t create the source. Try again.";
}
