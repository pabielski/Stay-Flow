import { apiFetch } from "../../../lib/http";
import type {
  CreateStayRequest,
  Stay,
  StayFilters,
  UpdateStayRequest,
  StayDetails,
} from "../types/stay";

export const stayKeys = {
  all: ["stays"] as const,
  list: (hotelId: number, filters: StayFilters) =>
    ["stays", hotelId, filters] as const,
  detail: (id: number) => ["stays", "detail", id] as const,
};

export function getStays(
  hotelId: number,
  filters: StayFilters,
): Promise<Stay[]> {
  const params = new URLSearchParams();
  if (filters.status !== null) {
    params.set("status", filters.status);
  }
  if (filters.from !== null) {
    params.set("from", filters.from);
  }
  if (filters.to !== null) {
    params.set("to", filters.to);
  }

  const queryString = params.toString();
  if (queryString === "") {
    return apiFetch<Stay[]>(`/api/hotels/${hotelId}/stays`);
  }
  return apiFetch<Stay[]>(`/api/hotels/${hotelId}/stays?${queryString}`);
}
export function getStay(id: number): Promise<StayDetails> {
  return apiFetch<StayDetails>(`/api/stays/${id}`);
}
export function createStay(request: CreateStayRequest): Promise<Stay> {
  return apiFetch<Stay>("/api/stays", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
export function updateStay(
  id: number,
  request: UpdateStayRequest,
): Promise<void> {
  return apiFetch<void>(`/api/stays/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}
export function checkInStay(id: number): Promise<void> {
  return apiFetch<void>(`/api/stays/${id}/check-in`, { method: "POST" });
}

export function checkOutStay(id: number): Promise<void> {
  return apiFetch<void>(`/api/stays/${id}/check-out`, { method: "POST" });
}

export function cancelStay(id: number): Promise<void> {
  return apiFetch<void>(`/api/stays/${id}/cancel`, { method: "POST" });
}
export function markStayAsPaid(id: number): Promise<void> {
  return apiFetch<void>(`/api/stays/${id}/mark-paid`, { method: "POST" });
}
