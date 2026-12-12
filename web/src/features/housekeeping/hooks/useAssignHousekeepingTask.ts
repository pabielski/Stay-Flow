import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  assignHousekeepingTask,
  housekeepingKeys,
} from "../api/housekeepingApi";

type AssignVariables = {
  id: number;
  userId: number;
};

export function useAssignHousekeepingTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, userId }: AssignVariables) =>
      assignHousekeepingTask(id, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
