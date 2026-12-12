import { useQuery } from "@tanstack/react-query";
import { getHousekeepingTasks, housekeepingKeys } from "../api/housekeepingApi";
import type { HousekeepingTaskFilters } from "../types/housekeeping";

export function useHousekeepingTasks(
  hotelId: number | null,
  filters: HousekeepingTaskFilters,
) {
  const query = useQuery({
    queryKey: housekeepingKeys.tasks(hotelId ?? 0, filters),
    queryFn: () => getHousekeepingTasks(hotelId!, filters),
    enabled: hotelId !== null,
    refetchInterval: 30000,
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
