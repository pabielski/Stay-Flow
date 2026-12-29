import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  checklistTemplateKeys,
  updateChecklistTemplate,
} from "../api/checklistTemplatesApi";
import type { UpdateChecklistTemplateRequest } from "../types/checklistTemplate";

type UpdateVariables = {
  id: number;
  request: UpdateChecklistTemplateRequest;
};

export function useUpdateChecklistTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateVariables) =>
      updateChecklistTemplate(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: checklistTemplateKeys.all });
    },
  });
}
