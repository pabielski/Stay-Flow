import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activateUser, userKeys } from "../api/usersApi";

export function useActivateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
