import { useQuery } from "@tanstack/react-query";
import {
  checklistTemplateKeys,
  getChecklistTemplates,
} from "../api/checklistTemplatesApi";

export function useChecklistTemplates(hotelId: number | null) {
  const query = useQuery({
    queryKey: checklistTemplateKeys.list(hotelId ?? 0),
    queryFn: () => getChecklistTemplates(hotelId!),
    enabled: hotelId !== null,
  });

  return {
    templates: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
