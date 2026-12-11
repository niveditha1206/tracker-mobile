import * as yup from "yup";

export const profileFormSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Enter your name")
    .max(60, "Keep it under 60 characters"),
  email: yup
    .string()
    .trim()
    .required("Enter your email address")
    .email("Enter a valid email address"),
});

export type ProfileFormValues = yup.InferType<typeof profileFormSchema>;
