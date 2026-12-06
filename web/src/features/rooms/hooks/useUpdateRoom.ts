import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { UpdateRoomRequest } from "../types/room";
import { roomKeys, updateRoom } from "../api/roomsApi";

type UpdateRoomVariables = {
  id: number;
  request: UpdateRoomRequest;
};

export function useUpdateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateRoomVariables) =>
      updateRoom(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
