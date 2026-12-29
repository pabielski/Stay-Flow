import { apiFetch } from "../../../lib/http";
import type {
  ContentPageSummary,
  ContentPageType,
  ContentPageVersion,
  CreateContentPageVersionRequest,
} from "../types/contentPage";

export const contentPageKeys = {
  all: ["contentPages"] as const,
  list: (hotelId: number) => ["contentPages", "list", hotelId] as const,
  versions: (hotelId: number, pageType: ContentPageType) =>
    ["contentPages", "versions", hotelId, pageType] as const,
};

export function getContentPages(
  hotelId: number,
): Promise<ContentPageSummary[]> {
  return apiFetch<ContentPageSummary[]>(`/api/hotels/${hotelId}/content-pages`);
}

export function getContentPageVersions(
  hotelId: number,
  pageType: ContentPageType,
): Promise<ContentPageVersion[]> {
  return apiFetch<ContentPageVersion[]>(
    `/api/hotels/${hotelId}/content-pages/${pageType}`,
  );
}

export function createContentPageVersion(
  hotelId: number,
  pageType: ContentPageType,
  request: CreateContentPageVersionRequest,
): Promise<ContentPageVersion> {
  return apiFetch<ContentPageVersion>(
    `/api/hotels/${hotelId}/content-pages/${pageType}/versions`,
    {
      method: "POST",
      body: JSON.stringify(request),
    },
  );
}

export function publishContentPage(id: number): Promise<void> {
  return apiFetch<void>(`/api/content-pages/${id}/publish`, {
    method: "POST",
  });
}
