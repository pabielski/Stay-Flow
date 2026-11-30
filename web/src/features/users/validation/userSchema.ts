import * as yup from "yup";

// Password rules mirror ASP.NET Core Identity defaults
// (length set in StayFlow.Data/DependencyInjection.cs).
export const createUserSchema = yup.object({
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
    .required("E-mail jest wymagany.")
    .email("Niepoprawny adres e-mail.")
    .max(254, "E-mail może mieć najwyżej 254 znaki."),
  password: yup
    .string()
    .required("Hasło jest wymagane.")
    .min(8, "Hasło musi mieć co najmniej 8 znaków.")
    .matches(/[a-z]/, "Hasło musi zawierać małą literę.")
    .matches(/[A-Z]/, "Hasło musi zawierać wielką literę.")
    .matches(/\d/, "Hasło musi zawierać cyfrę.")
    .matches(/[^a-zA-Z0-9]/, "Hasło musi zawierać znak specjalny."),
  // Select value: "" means no hotel assigned.
  hotelId: yup.string().default(""),
  roles: yup
    .array(yup.string().required())
    .min(1, "Wybierz co najmniej jedną rolę.")
    .required(),
});

export type CreateUserFormValues = yup.InferType<typeof createUserSchema>;
