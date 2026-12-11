import { useMutation, useQueryClient } from "@tanstack/react-query";
import { roomKeys } from "../../rooms/api/roomsApi";
import { stayKeys, updateStay } from "../api/staysApi";
import type { UpdateStayRequest } from "../types/stay";

type UpdateStayVariables = {
  id: number;
  request: UpdateStayRequest;
};

export function useUpdateStay() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateStayVariables) =>
      updateStay(id, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: stayKeys.all });
      // Moving a checked-in guest marks the old room as dirty.
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
