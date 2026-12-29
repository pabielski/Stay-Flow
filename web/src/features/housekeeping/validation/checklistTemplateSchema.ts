import * as yup from "yup";

export const checklistTemplateSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Nazwa jest wymagana.")
    .max(200, "Nazwa może mieć najwyżej 200 znaków."),
  taskType: yup
    .string()
    .oneOf(["departure", "stay_over"] as const, "Wybierz typ zadania.")
    .required("Wybierz typ zadania."),
  items: yup
    .array(
      yup.object({
        description: yup
          .string()
          .trim()
          .required("Treść punktu jest wymagana.")
          .max(300, "Punkt może mieć najwyżej 300 znaków."),
        isRequired: yup.boolean().required(),
      }),
    )
    .min(1, "Szablon musi mieć co najmniej jeden punkt.")
    .required(),
});

export type ChecklistTemplateFormValues = yup.InferType<
  typeof checklistTemplateSchema
>;
