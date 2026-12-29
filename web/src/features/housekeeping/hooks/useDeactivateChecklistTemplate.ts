import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  checklistTemplateKeys,
  deactivateChecklistTemplate,
} from "../api/checklistTemplatesApi";

export function useDeactivateChecklistTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deactivateChecklistTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: checklistTemplateKeys.all });
    },
  });
}
