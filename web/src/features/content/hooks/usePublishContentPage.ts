import { useMutation, useQueryClient } from "@tanstack/react-query";
import { contentPageKeys, publishContentPage } from "../api/contentPagesApi";

export function usePublishContentPage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: publishContentPage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contentPageKeys.all });
    },
  });
}
