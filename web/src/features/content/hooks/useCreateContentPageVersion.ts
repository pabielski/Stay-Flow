import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  contentPageKeys,
  createContentPageVersion,
} from "../api/contentPagesApi";
import type {
  ContentPageType,
  CreateContentPageVersionRequest,
} from "../types/contentPage";

type CreateVersionVariables = {
  hotelId: number;
  pageType: ContentPageType;
  request: CreateContentPageVersionRequest;
};

export function useCreateContentPageVersion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ hotelId, pageType, request }: CreateVersionVariables) =>
      createContentPageVersion(hotelId, pageType, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentPageKeys.all });
    },
  });
}
