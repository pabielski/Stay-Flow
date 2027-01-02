import { useMutation, useQueryClient } from "@tanstack/react-query";
import { guestPortalKeys, submitOnlineCheckIn } from "../api/guestPortalApi";
import type { SubmitOnlineCheckInRequest } from "../types/guestPortal";

export function useSubmitOnlineCheckIn(token: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: SubmitOnlineCheckInRequest) =>
      submitOnlineCheckIn(token, request),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: guestPortalKeys.detail(token),
      });
    },
  });
}
