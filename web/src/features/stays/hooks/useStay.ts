import { useQuery } from "@tanstack/react-query";
import { getStay, stayKeys } from "../api/staysApi";

export function useStay(id: number | null) {
  const query = useQuery({
    queryKey: stayKeys.detail(id ?? 0),
    queryFn: () => getStay(id!),
    enabled: id !== null,
  });

  return {
    stay: query.data ?? null,
    isLoading: query.isPending,
    error: query.error?.message ?? null,
  };
}
