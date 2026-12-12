import { useMutation, useQueryClient } from "@tanstack/react-query";
import { housekeepingKeys, completeTask } from "../api/housekeepingApi";

export function useCompleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
