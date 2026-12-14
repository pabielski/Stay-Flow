import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deactivateUser, userKeys } from "../api/usersApi";

export function useDeactivateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deactivateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
