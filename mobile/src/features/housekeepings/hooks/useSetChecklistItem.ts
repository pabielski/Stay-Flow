import { useMutation, useQueryClient } from "@tanstack/react-query";
import { housekeepingKeys, setChecklistItem } from "../api/housekeepingApi";

type SetChecklistItemVariables = {
  taskId: number;
  itemId: number;
  isDone: boolean;
};

export function useSetChecklistItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, itemId, isDone }: SetChecklistItemVariables) =>
      setChecklistItem(taskId, itemId, isDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
