import * as yup from "yup";

import {
  SWATCH_COLORS,
  type SwatchColor,
} from "@/components/form/color-swatches";

/** Same limit as income source names. */
export const MAX_NAME_LENGTH = 30;

/** `existingNames`: categories already set up, so duplicates are caught before sending. */
export function categoryFormSchema(existingNames: string[]) {
  const taken = new Set(existingNames.map((n) => n.trim().toLowerCase()));
  return yup.object({
    name: yup
      .string()
      .trim()
      .required("Enter a name")
      .max(MAX_NAME_LENGTH, `Use ${MAX_NAME_LENGTH} characters or fewer`)
      .test(
        "unique",
        "You already have a category with this name",
        (v) => !taken.has((v ?? "").trim().toLowerCase()),
      ),
    color: yup
      .mixed<SwatchColor>()
      .oneOf(SWATCH_COLORS.map((c) => c.key))
      .required(),
  });
}

export type CategoryFormValues = yup.InferType<
  ReturnType<typeof categoryFormSchema>
>;

export const DEFAULT_VALUES: CategoryFormValues = {
  name: "",
  color: "blue",
};
