import { apiFetch } from "../../../lib/http";
import type {
  HousekeepingTask,
  HousekeepingTaskDetails,
} from "../types/housekeeping";

export const housekeepingKeys = {
  all: ["housekeeping"] as const,
  myTasks: () => ["housekeeping", "my-tasks"] as const,
  task: (id: number) => ["housekeeping", "task", id] as const,
};

export function getMyTasks(): Promise<HousekeepingTask[]> {
  return apiFetch<HousekeepingTask[]>("/api/housekeeping/my-tasks");
}

export function getTaskDetails(id: number): Promise<HousekeepingTaskDetails> {
  return apiFetch<HousekeepingTaskDetails>(`/api/housekeeping/tasks/${id}`);
}

export function startTask(id: number): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${id}/start`, {
    method: "POST",
  });
}

export function setChecklistItem(
  taskId: number,
  itemId: number,
  isDone: boolean,
): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${taskId}/items/${itemId}`, {
    method: "PUT",
    body: JSON.stringify({ isDone }),
  });
}

export function completeTask(id: number): Promise<void> {
  return apiFetch<void>(`/api/housekeeping/tasks/${id}/complete`, {
    method: "POST",
  });
}
