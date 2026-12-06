import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createRoom, roomKeys } from "../api/roomsApi";

export function useCreateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
