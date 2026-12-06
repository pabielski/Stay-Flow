import * as yup from "yup";

export const roomSchema = yup.object({
  roomTypeId: yup.string().required("Wybierz typ pokoju."),
  number: yup
    .string()
    .trim()
    .required("Numer pokoju jest wymagany.")
    .max(10, "Numer może mieć najwyżej 10 znaków."),
  floor: yup
    .number()
    .typeError("Podaj piętro jako liczbę.")
    .integer("Piętro musi być liczbą całkowitą.")
    .min(-5, "Piętro musi być od -5 do 200.")
    .max(200, "Piętro musi być od -5 do 200.")
    .required("Piętro jest wymagane."),
  notes: yup.string().trim().default(""),
});

export type RoomFormValues = yup.InferType<typeof roomSchema>;
