import * as yup from "yup";

export const contentPageSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Tytuł jest wymagany.")
    .max(200, "Tytuł może mieć najwyżej 200 znaków."),
  content: yup
    .string()
    .trim()
    .required("Treść jest wymagana.")
    .max(20000, "Treść może mieć najwyżej 20 000 znaków."),
});

export type ContentPageFormValues = yup.InferType<typeof contentPageSchema>;
