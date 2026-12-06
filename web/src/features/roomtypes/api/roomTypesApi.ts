import { apiFetch } from "../../../lib/http";
import type {
  CreateRoomTypeRequest,
  RoomType,
  UpdateRoomTypeRequest,
} from "../types/roomTypes";

export const roomTypesKeys = {
  all: ["roomTypes"] as const,
};

export function getRoomTypes(hotelId: number) {
  return apiFetch<RoomType[]>(`/api/hotels/${hotelId}/room-types`);
}

export function createRoomType(request: CreateRoomTypeRequest) {
  return apiFetch<RoomType>("/api/room-types", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateRoomType(id: number, request: UpdateRoomTypeRequest) {
  return apiFetch<void>(`/api/room-types/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function deactivateRoomType(id: number) {
  return apiFetch<void>(`/api/room-types/${id}`, {
    method: "DELETE",
  });
}
