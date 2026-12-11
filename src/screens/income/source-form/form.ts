import { isAxiosError } from "axios";
import * as yup from "yup";

import { SWATCH_COLORS, type SwatchColor } from "@/components/form/color-swatches";

/** Same limit the API enforces on a source's name. */
export const MAX_NAME_LENGTH = 30;

export const incomeSourceFormSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Enter a name")
    .max(MAX_NAME_LENGTH, `Use ${MAX_NAME_LENGTH} characters or fewer`),
  color: yup
    .mixed<SwatchColor>()
    .oneOf(SWATCH_COLORS.map((c) => c.key))
    .required(),
});

export type IncomeSourceFormValues = yup.InferType<
  typeof incomeSourceFormSchema
>;

export const DEFAULT_VALUES: IncomeSourceFormValues = {
  name: "",
  color: "blue",
};

/** The API's own message (e.g. a duplicate name), if it sent one. */
export function apiMessage(error: unknown): string | undefined {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string" && message !== "") return message;
  }
  return undefined;
}
