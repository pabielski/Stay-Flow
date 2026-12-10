import * as yup from "yup";

export const guestSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required("Imię jest wymagane.")
    .max(100, "Imię może mieć maksymalnie 100 znaków."),
  lastName: yup
    .string()
    .trim()
    .required("Nazwisko jest wymagane.")
    .max(100, "Nazwisko może mieć maksymalnie 100 znaków."),
  // Optional: yup's email() skips empty strings.
  email: yup
    .string()
    .trim()
    .email("Nieprawidłowy adres e-mail.")
    .max(254, "Adres e-mail może mieć maksymalnie 254 znaki.")
    .default(""),
  phone: yup
    .string()
    .trim()
    .max(30, "Telefon może mieć maksymalnie 30 znaków.")
    .default(""),
});

export type GuestFormValues = yup.InferType<typeof guestSchema>;
