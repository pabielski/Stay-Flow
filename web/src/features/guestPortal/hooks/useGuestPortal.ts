import { useQuery } from "@tanstack/react-query";
import { getGuestPortal, guestPortalKeys } from "../api/guestPortalApi";

export function useGuestPortal(token: string | undefined) {
  const query = useQuery({
    queryKey: guestPortalKeys.detail(token ?? ""),
    queryFn: () => getGuestPortal(token!),
    enabled: token !== undefined,
  });

  return {
    portal: query.data ?? null,
    isLoading: query.isPending && token !== undefined,
    error: query.error?.message ?? null,
  };
}
