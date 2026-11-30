import { apiFetch } from "../../../lib/http";
import type {
  CreateHotelRequest,
  Hotel,
  UpdateHotelRequest,
} from "../types/hotel";

export const hotelKeys = {
  all: ["hotels"] as const,
};

export function getHotels() {
  return apiFetch<Hotel[]>("/api/hotels");
}

export function createHotel(request: CreateHotelRequest) {
  return apiFetch<Hotel>("/api/hotels", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateHotel(id: number, request: UpdateHotelRequest) {
  return apiFetch<void>(`/api/hotels/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function deactivateHotel(id: number) {
  return apiFetch<void>(`/api/hotels/${id}`, {
    method: "DELETE",
  });
}
