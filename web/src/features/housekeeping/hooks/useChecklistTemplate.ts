import { useQuery } from "@tanstack/react-query";
import {
  checklistTemplateKeys,
  getChecklistTemplate,
} from "../api/checklistTemplatesApi";

// id is null on the "new template" page: the query is skipped there.
export function useChecklistTemplate(id: number | null) {
  const query = useQuery({
    queryKey: checklistTemplateKeys.detail(id ?? 0),
    queryFn: () => getChecklistTemplate(id!),
    enabled: id !== null,
  });

  return {
    template: query.data ?? null,
    isLoading: query.isPending && id !== null,
    error: query.error?.message ?? null,
  };
}
