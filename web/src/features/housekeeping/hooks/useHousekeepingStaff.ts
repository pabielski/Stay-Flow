import { useQuery } from "@tanstack/react-query";
import { getHousekeepingStaff, housekeepingKeys } from "../api/housekeepingApi";

export function useHousekeepingStaff(hotelId: number | null) {
  const query = useQuery({
    queryKey: housekeepingKeys.staff(hotelId ?? 0),
    queryFn: () => getHousekeepingStaff(hotelId!),
    enabled: hotelId !== null,
  });

  return {
    staff: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
