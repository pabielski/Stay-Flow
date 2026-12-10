import { useQuery } from "@tanstack/react-query";
import { getStays, stayKeys } from "../api/staysApi";
import type { StayFilters } from "../types/stay";

export function useStays(hotelId: number | null, filters: StayFilters) {
  const query = useQuery({
    queryKey: stayKeys.list(hotelId ?? 0, filters),
    queryFn: () => getStays(hotelId!, filters),
    enabled: hotelId !== null,
  });

  return {
    stays: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
