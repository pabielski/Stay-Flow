import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  checklistTemplateKeys,
  createChecklistTemplate,
} from "../api/checklistTemplatesApi";

export function useCreateChecklistTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createChecklistTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: checklistTemplateKeys.all });
    },
  });
}
