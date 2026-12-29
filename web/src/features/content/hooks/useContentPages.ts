import { useQuery } from "@tanstack/react-query";
import { contentPageKeys, getContentPages } from "../api/contentPagesApi";

export function useContentPages(hotelId: number | null) {
  const query = useQuery({
    queryKey: contentPageKeys.list(hotelId ?? 0),
    queryFn: () => getContentPages(hotelId!),
    enabled: hotelId !== null,
  });

  return {
    pages: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
