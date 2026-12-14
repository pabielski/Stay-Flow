import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser, userKeys } from "../api/usersApi";
import type { UpdateUserRequest } from "../types/user";

type UpdateVariables = {
  id: number;
  request: UpdateUserRequest;
};

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateVariables) => updateUser(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
