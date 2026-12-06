import { useQuery } from "@tanstack/react-query";
import { getRoomTypes, roomTypesKeys } from "../api/roomTypesApi";

type UseRoomTypesOptions = {
  includeInactive: boolean;
};

export function useRoomTypes(
  hotelId: number,
  { includeInactive }: UseRoomTypesOptions,
) {
  const query = useQuery({
    queryKey: [...roomTypesKeys.all, hotelId],
    queryFn: () => getRoomTypes(hotelId),
  });

  const allRoomTypes = query.data ?? [];
  const roomTypes = includeInactive
    ? allRoomTypes
    : allRoomTypes.filter((roomType) => roomType.isActive);

  return {
    roomTypes,
    isLoading: query.isPending,
    error: query.error?.message ?? null,
  };
}
