import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markStayAsPaid, stayKeys } from "../api/staysApi";

export function useMarkStayAsPaid() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markStayAsPaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
    },
  });
}
