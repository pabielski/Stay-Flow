import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createStay, stayKeys } from "../api/staysApi";

export function useCreateStay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createStay,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
    },
  });
}
