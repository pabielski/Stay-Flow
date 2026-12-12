import { useQuery } from "@tanstack/react-query";
import { getTaskDetails, housekeepingKeys } from "../api/housekeepingApi";

export function useTaskDetails(id: number) {
  const query = useQuery({
    queryKey: housekeepingKeys.task(id),
    queryFn: () => getTaskDetails(id),
  });

  return {
    task: query.data ?? null,
    isLoading: query.isPending,
    error: query.error?.message ?? null,
  };
}
