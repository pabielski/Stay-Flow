import { apiFetch } from "../../../lib/http";
import type {
  ChecklistTemplate,
  CreateChecklistTemplateRequest,
  UpdateChecklistTemplateRequest,
} from "../types/checklistTemplate";

export const checklistTemplateKeys = {
  all: ["checklistTemplates"] as const,
  list: (hotelId: number) => ["checklistTemplates", "list", hotelId] as const,
  detail: (id: number) => ["checklistTemplates", "detail", id] as const,
};

export function getChecklistTemplates(
  hotelId: number,
): Promise<ChecklistTemplate[]> {
  return apiFetch<ChecklistTemplate[]>(
    `/api/hotels/${hotelId}/checklist-templates`,
  );
}

export function getChecklistTemplate(id: number): Promise<ChecklistTemplate> {
  return apiFetch<ChecklistTemplate>(`/api/checklist-templates/${id}`);
}

export function createChecklistTemplate(
  request: CreateChecklistTemplateRequest,
): Promise<ChecklistTemplate> {
  return apiFetch<ChecklistTemplate>("/api/checklist-templates", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateChecklistTemplate(
  id: number,
  request: UpdateChecklistTemplateRequest,
): Promise<void> {
  return apiFetch<void>(`/api/checklist-templates/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function activateChecklistTemplate(id: number): Promise<void> {
  return apiFetch<void>(`/api/checklist-templates/${id}/activate`, {
    method: "POST",
  });
}

export function deactivateChecklistTemplate(id: number): Promise<void> {
  return apiFetch<void>(`/api/checklist-templates/${id}/deactivate`, {
    method: "POST",
  });
}
