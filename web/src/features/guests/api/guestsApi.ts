import { apiFetch } from "../../../lib/http";
import type {
  CreateGuestRequest,
  Guest,
  UpdateGuestRequest,
} from "../types/guest";

export const guestKeys = {
  all: ["guests"] as const,
  list: (hotelId: number | null, search: string) =>
    ["guests", hotelId, search] as const,
};

export function getGuests(hotelId: number, search: string): Promise<Guest[]> {
  const params = new URLSearchParams();
  const trimmedSearch = search.trim();
  if (trimmedSearch !== "") {
    params.set("search", trimmedSearch);
  }

  const queryString = params.toString();
  if (queryString === "") {
    return apiFetch<Guest[]>(`/api/hotels/${hotelId}/guests`);
  }
  return apiFetch<Guest[]>(`/api/hotels/${hotelId}/guests?${queryString}`);
}

export function createGuest(request: CreateGuestRequest): Promise<Guest> {
  return apiFetch<Guest>("/api/guests", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateGuest(
  id: number,
  request: UpdateGuestRequest,
): Promise<void> {
  return apiFetch<void>(`/api/guests/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}
export function deleteGuest(id: number): Promise<void> {
  return apiFetch<void>(`/api/guests/${id}`, { method: "DELETE" });
}
