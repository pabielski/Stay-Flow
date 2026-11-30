import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser, userKeys } from "../api/usersApi";

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
