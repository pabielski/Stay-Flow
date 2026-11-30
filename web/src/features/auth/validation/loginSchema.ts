import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Podaj adres e-mail.")
    .email("Niepoprawny adres e-mail."),
  password: yup.string().required("Podaj hasło."),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
