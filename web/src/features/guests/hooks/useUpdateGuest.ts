import { useMutation, useQueryClient } from "@tanstack/react-query";
import { guestKeys, updateGuest } from "../api/guestsApi";
import type { UpdateGuestRequest } from "../types/guest";

type UpdateGuestVariables = {
  id: number;
  request: UpdateGuestRequest;
};

export function useUpdateGuest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateGuestVariables) =>
      updateGuest(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: guestKeys.all });
    },
  });
}
