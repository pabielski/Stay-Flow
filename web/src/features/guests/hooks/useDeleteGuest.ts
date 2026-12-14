import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteGuest, guestKeys } from "../api/guestsApi";

export function useDeleteGuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGuest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: guestKeys.all });
    },
  });
}
