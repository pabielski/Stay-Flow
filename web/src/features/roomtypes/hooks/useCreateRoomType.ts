import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRoomType, roomTypesKeys } from "../api/roomTypesApi";

export function useCreateRoomType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRoomType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomTypesKeys.all });
    },
  });
}
