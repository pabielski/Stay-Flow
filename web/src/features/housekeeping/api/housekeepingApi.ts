import { apiFetch } from "../../../lib/http";
import type {
  HousekeepingTask,
  HousekeepingTaskFilters,
  StaffMember,
} from "../types/housekeeping";

export const housekeepingKeys = {
  all: ["housekeeping"] as const,
  tasks: (hotelId: number, filters: HousekeepingTaskFilters) =>
    ["housekeeping", "tasks", hotelId, filters] as const,
  staff: (hotelId: number) => ["housekeeping", "staff", hotelId] as const,
};

export function getHousekeepingTasks(
  hotelId: number,
  filters: HousekeepingTaskFilters,
): Promise<HousekeepingTask[]> {
  const params = new URLSearchParams();
  if (filters.status !== null) {
    params.set("status", filters.status);
  }
  if (filters.date !== null) {
    params.set("date", filters.date);
  }

  const queryString = params.toString();
  if (queryString === "") {
    return apiFetch<HousekeepingTask[]>(
      `/api/hotels/${hotelId}/housekeeping/tasks`,
    );
  }
  return apiFetch<HousekeepingTask[]>(
    `/api/hotels/${hotelId}/housekeeping/tasks?${queryString}`,
  );
}

export function getHousekeepingStaff(hotelId: number): Promise<StaffMember[]> {
  return apiFetch<StaffMember[]>(`/api/hotels/${hotelId}/housekeeping/staff`);
}

export function assignHousekeepingTask(
  id: number,
  userId: number,
): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${id}/assign`, {
    method: "POST",
    body: JSON.stringify({ userId }),
  });
}

export function approveHousekeepingTask(
  id: number,
  notes: string | null,
): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${id}/approve`, {
    method: "POST",
    body: JSON.stringify({ notes }),
  });
}

export function requestHousekeepingRework(
  id: number,
  notes: string,
): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${id}/request-rework`, {
    method: "POST",
    body: JSON.stringify({ notes }),
  });
}
