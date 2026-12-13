import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  approveHousekeepingTask,
  housekeepingKeys,
} from "../api/housekeepingApi";

type ApproveVariables = {
  id: number;
  notes: string | null;
};

export function useApproveHousekeepingTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, notes }: ApproveVariables) =>
      approveHousekeepingTask(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
