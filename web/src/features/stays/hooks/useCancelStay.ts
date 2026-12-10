import { useMutation, useQueryClient } from "@tanstack/react-query";
import { stayKeys, cancelStay } from "../api/staysApi";

export function useCancelStay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelStay,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
    },
  });
}
