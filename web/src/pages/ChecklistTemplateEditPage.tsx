import { useNavigate, useParams, useSearchParams } from "react-router";
import { Alert, CircularProgress } from "@mui/material";
import { ChecklistTemplateForm } from "../features/housekeeping/components/ChecklistTemplateForm";
import { useChecklistTemplate } from "../features/housekeeping/hooks/useChecklistTemplate";
import { useCreateChecklistTemplate } from "../features/housekeeping/hooks/useCreateChecklistTemplate";
import { useUpdateChecklistTemplate } from "../features/housekeeping/hooks/useUpdateChecklistTemplate";
import type {
  ChecklistTemplate,
  UpdateChecklistTemplateRequest,
} from "../features/housekeeping/types/checklistTemplate";
import type { ChecklistTemplateFormValues } from "../features/housekeeping/validation/checklistTemplateSchema";

const emptyValues: ChecklistTemplateFormValues = {
  name: "",
  taskType: "departure",
  // One empty row to start with: a template needs at least one item.
  items: [{ description: "", isRequired: true }],
};

function toFormValues(
  template: ChecklistTemplate,
): ChecklistTemplateFormValues {
  return {
    name: template.name,
    taskType: template.taskType,
    items: template.items.map((item) => ({
      description: item.description,
      isRequired: item.isRequired,
    })),
  };
}

function toRequest(
  values: ChecklistTemplateFormValues,
): UpdateChecklistTemplateRequest {
  return {
    name: values.name,
    taskType: values.taskType,
    items: values.items,
  };
}

export function ChecklistTemplateEditPage() {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const templateId = id !== undefined ? Number(id) : null;
  const isEdit = templateId !== null;

  const [searchParams] = useSearchParams();
  const newHotelId = Number(searchParams.get("hotelId"));

  const { template, isLoading, error } = useChecklistTemplate(templateId);
  const createTemplate = useCreateChecklistTemplate();
  const updateTemplate = useUpdateChecklistTemplate();
  const activeMutation = isEdit ? updateTemplate : createTemplate;

  const goToList = () => navigate("/housekeeping/templates");

  const save = (values: ChecklistTemplateFormValues) => {
    const request = toRequest(values);

    if (templateId !== null) {
      updateTemplate.mutate(
        { id: templateId, request },
        { onSuccess: goToList },
      );
      return;
    }

    createTemplate.mutate(
      { ...request, hotelId: newHotelId },
      { onSuccess: goToList },
    );
  };

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!isEdit && !newHotelId) {
    return (
      <Alert severity="error">Nie wybrano hotelu dla nowego szablonu.</Alert>
    );
  }

  return (
    <ChecklistTemplateForm
      title={template !== null ? template.name : "Nowy szablon checklisty"}
      isActive={template !== null ? template.isActive : null}
      defaultValues={template !== null ? toFormValues(template) : emptyValues}
      isSaving={activeMutation.isPending}
      error={activeMutation.error?.message ?? null}
      onSubmit={save}
      onCancel={goToList}
    />
  );
}
