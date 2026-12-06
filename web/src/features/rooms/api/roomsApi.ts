import { apiFetch } from "../../../lib/http";
import type { CreateRoomRequest, Room, UpdateRoomRequest } from "../types/room";

export const roomKeys = {
  all: ["rooms"] as const,
  list: (hotelId: number, roomTypeId: number | null) =>
    ["rooms", hotelId, roomTypeId] as const,
};

export function getRooms(hotelId: number, roomTypeId: number | null) {
  const query = roomTypeId !== null ? `?roomTypeId=${roomTypeId}` : "";
  return apiFetch<Room[]>(`/api/hotels/${hotelId}/rooms${query}`);
}

export function createRoom(request: CreateRoomRequest) {
  return apiFetch<Room>("/api/rooms", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateRoom(id: number, request: UpdateRoomRequest) {
  return apiFetch<void>(`/api/rooms/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function deactivateRoom(id: number) {
  return apiFetch<void>(`/api/rooms/${id}`, {
    method: "DELETE",
  });
}
