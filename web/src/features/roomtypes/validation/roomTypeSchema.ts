import * as yup from "yup";

export const roomTypeSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Nazwa jest wymagana.")
    .max(200, "Nazwa może mieć najwyżej 200 znaków."),
  description: yup.string().trim().default(""),
  maxOccupancy: yup
    .number()
    .typeError("Liczba osób musi być liczbą.")
    .required("Liczba osób jest wymagana.")
    .integer("Liczba osób musi być liczbą całkowitą.")
    .min(1, "Liczba osób musi wynosić co najmniej 1.")
    .max(20, "Liczba osób może wynosić najwyżej 20."),
  sizeM2: yup
    .number()
    .typeError("Metraż musi być liczbą.")
    .required("Metraż jest wymagany.")
    .moreThan(0, "Metraż musi być większy od 0.")
    .max(9999.99, "Metraż może wynosić najwyżej 9999,99 m²."),
  pricePerNight: yup
    .number()
    .typeError("Cena musi być liczbą.")
    .required("Cena jest wymagana.")
    .min(0, "Cena nie może być ujemna.")
    .max(100000, "Cena może wynosić najwyżej 100 000 zł."),
});

export type RoomTypeFormValues = yup.InferType<typeof roomTypeSchema>;
