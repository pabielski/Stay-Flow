import { useMutation, useQueryClient } from "@tanstack/react-query";
import { roomTypesKeys, updateRoomType } from "../api/roomTypesApi";
import type { UpdateRoomTypeRequest } from "../types/roomTypes";

type UpdateRoomTypeVariables = {
  id: number;
  request: UpdateRoomTypeRequest;
};

export function useUpdateRoomType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateRoomTypeVariables) =>
      updateRoomType(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomTypesKeys.all });
    },
  });
}
