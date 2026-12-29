export type ContentPageType = "terms" | "privacy" | "info";

export type ContentPageVersion = {
  id: number;
  hotelId: number;
  pageType: ContentPageType;
  version: number;
  title: string;
  content: string;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ContentPageSummary = {
  pageType: ContentPageType;
  published: ContentPageVersion | null;
  draft: ContentPageVersion | null;
};

export type CreateContentPageVersionRequest = {
  title: string;
  content: string;
};
