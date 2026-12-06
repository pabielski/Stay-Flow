import { useQuery } from "@tanstack/react-query";
import { getRooms, roomKeys } from "../api/roomsApi";

export function useRooms(hotelId: number | null, roomTypeId: number | null) {
  const query = useQuery({
    queryKey: roomKeys.list(hotelId ?? 0, roomTypeId),
    queryFn: () => getRooms(hotelId!, roomTypeId),
    enabled: hotelId !== null,
  });

  return {
    rooms: query.data ?? [],
    isLoading: query.isPending && hotelId !== null,
    error: query.error?.message ?? null,
  };
}
