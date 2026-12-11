import * as yup from "yup";

export const staySchema = yup.object({
  roomId: yup.string().required("Wybierz pokój."),
  checkInDate: yup.string().required("Podaj datę przyjazdu."),
  checkOutDate: yup
    .string()
    .required("Podaj datę wyjazdu.")
    .test(
      "after-check-in",
      "Data wyjazdu musi być późniejsza niż data przyjazdu.",
      function (checkOutDate) {
        const checkInDate = this.parent.checkInDate;
        if (!checkOutDate || !checkInDate) {
          return true;
        }
        return checkOutDate > checkInDate;
      },
    ),
  notes: yup
    .string()
    .trim()
    .max(1000, "Uwagi mogą mieć maksymalnie 1000 znaków.")
    .default(""),
});

export type StayFormValues = yup.InferType<typeof staySchema>;
