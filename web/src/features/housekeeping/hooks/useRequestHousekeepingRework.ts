import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  housekeepingKeys,
  requestHousekeepingRework,
} from "../api/housekeepingApi";

type RequestReworkVariables = {
  id: number;
  notes: string;
};

export function useRequestHousekeepingRework() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, notes }: RequestReworkVariables) =>
      requestHousekeepingRework(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: housekeepingKeys.all });
    },
  });
}
