import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createGuest, guestKeys } from "../api/guestsApi";

export function useCreateGuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGuest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: guestKeys.all });
    },
  });
}
