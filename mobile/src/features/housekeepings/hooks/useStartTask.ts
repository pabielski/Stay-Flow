import { useMutation, useQueryClient } from "@tanstack/react-query";
import { housekeepingKeys, startTask } from "../api/housekeepingApi";

export function useStartTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
