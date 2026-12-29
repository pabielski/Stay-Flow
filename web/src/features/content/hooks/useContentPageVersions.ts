import { useQuery } from "@tanstack/react-query";
import {
  contentPageKeys,
  getContentPageVersions,
} from "../api/contentPagesApi";
import type { ContentPageType } from "../types/contentPage";

export function useContentPageVersions(
  hotelId: number | null,
  pageType: ContentPageType,
) {
  const query = useQuery({
    queryKey: contentPageKeys.versions(hotelId ?? 0, pageType),
    queryFn: () => getContentPageVersions(hotelId!, pageType),
    enabled: hotelId !== null,
  });

  return {
    versions: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
