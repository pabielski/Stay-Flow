import * as yup from "yup";

export const userSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required("Imię jest wymagane.")
    .max(100, "Imię może mieć najwyżej 100 znaków."),
  lastName: yup
    .string()
    .trim()
    .required("Nazwisko jest wymagane.")
    .max(100, "Nazwisko może mieć najwyżej 100 znaków."),
  email: yup
    .string()
    .trim()
    .default("")
    .when("$isEdit", {
      is: true,
      then: (schema) => schema,
      otherwise: (schema) =>
        schema
          .required("E-mail jest wymagany.")
          .email("Niepoprawny adres e-mail.")
          .max(254, "E-mail może mieć najwyżej 254 znaki."),
    }),
  password: yup
    .string()
    .default("")
    .when("$isEdit", {
      is: true,
      then: (schema) => schema,
      otherwise: (schema) =>
        schema
          .required("Hasło jest wymagane.")
          .min(8, "Hasło musi mieć co najmniej 8 znaków.")
          .matches(/[a-z]/, "Hasło musi zawierać małą literę.")
          .matches(/[A-Z]/, "Hasło musi zawierać wielką literę.")
          .matches(/\d/, "Hasło musi zawierać cyfrę.")
          .matches(/[^a-zA-Z0-9]/, "Hasło musi zawierać znak specjalny."),
    }),
  hotelId: yup.string().default(""),
  roles: yup
    .array(yup.string().required())
    .min(1, "Wybierz co najmniej jedną rolę.")
    .required(),
});

export type UserFormValues = yup.InferType<typeof userSchema>;
