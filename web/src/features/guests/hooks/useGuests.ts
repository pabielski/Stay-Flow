import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getGuests, guestKeys } from "../api/guestsApi";

export function useGuests(hotelId: number | null, search: string) {
  return useQuery({
    queryKey: guestKeys.list(hotelId, search),
    queryFn: () => {
      if (hotelId === null) {
        throw new Error("Nie wybrano hotelu.");
      }
      return getGuests(hotelId, search);
    },
    enabled: hotelId !== null,
    placeholderData: keepPreviousData,
  });
}
