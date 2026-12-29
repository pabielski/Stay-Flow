import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  activateChecklistTemplate,
  checklistTemplateKeys,
} from "../api/checklistTemplatesApi";

export function useActivateChecklistTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activateChecklistTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: checklistTemplateKeys.all });
    },
  });
}
