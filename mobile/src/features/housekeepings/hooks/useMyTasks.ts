import { useQuery } from "@tanstack/react-query";
import { getMyTasks, housekeepingKeys } from "../api/housekeepingApi";

export function useMyTasks() {
  const query = useQuery({
    queryKey: housekeepingKeys.myTasks(),
    queryFn: getMyTasks,
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isPending,
    error: query.error?.message ?? null,
    isRefreshing: query.isRefetching,
    refresh: query.refetch,
  };
}
