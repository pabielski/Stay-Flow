import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkInStay, stayKeys } from "../api/staysApi";

export function useCheckInStay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkInStay,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
    },
  });
}
