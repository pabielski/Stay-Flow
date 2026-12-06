import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deactivateRoomType, roomTypesKeys } from "../api/roomTypesApi";

export function useDeactivateRoomType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deactivateRoomType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomTypesKeys.all });
    },
  });
}
