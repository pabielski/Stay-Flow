import { useMutation, useQueryClient } from "@tanstack/react-query";
import { roomKeys } from "../../rooms/api/roomsApi";
import { checkOutStay, stayKeys } from "../api/staysApi";

export function useCheckOutStay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkOutStay,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
      // Check-out marks the room as dirty.
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
