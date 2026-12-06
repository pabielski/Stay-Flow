import { roomKeys, deactivateRoom } from "../api/roomsApi";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function useDeactivateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deactivateRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
