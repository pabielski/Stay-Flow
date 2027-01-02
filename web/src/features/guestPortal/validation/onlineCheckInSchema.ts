import * as yup from "yup";
import { guestSchema } from "../../guests/validation/guestSchema";

export const onlineCheckInSchema = guestSchema.shape({
  estimatedArrivalTime: yup.string().default(""),
  guestNotes: yup
    .string()
    .trim()
    .max(1000, "Uwagi mogą mieć maksymalnie 1000 znaków.")
    .default(""),
  acceptTerms: yup
    .boolean()
    .default(false)
    .test(
      "accepted",
      "Zaakceptuj regulamin, aby dokończyć zameldowanie.",
      (value) => value === true,
    ),
  paymentMethod: yup
    .string()
    .default("")
    .when("$requiresPayment", {
      is: true,
      then: (schema) => schema.required("Wybierz metodę płatności."),
    }),
  // Simulated payment: the code is only validated, never sent to the API.
  blikCode: yup
    .string()
    .default("")
    .when("paymentMethod", {
      is: "blik",
      then: (schema) =>
        schema
          .required("Wpisz kod BLIK.")
          .matches(/^\d{6}$/, "Kod BLIK ma 6 cyfr."),
    }),
});

export type OnlineCheckInFormValues = yup.InferType<typeof onlineCheckInSchema>;
