import { apiFetch } from "../../../lib/http";
import type { Hotel } from "../types/hotel";

export const hotelKeys = {
  all: ["hotels"] as const,
};

export function getHotels(): Promise<Hotel[]> {
  return apiFetch<Hotel[]>("/api/hotels");
}
