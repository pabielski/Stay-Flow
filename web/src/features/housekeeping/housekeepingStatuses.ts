import type { HousekeepingTaskStatus } from "./types/housekeeping";

type StatusInfo = {
  label: string;
  color: "default" | "success" | "warning" | "error" | "info";
};

export const housekeepingTaskStatuses: Record<
  HousekeepingTaskStatus,
  StatusInfo
> = {
  pending: { label: "Do przydzielenia", color: "warning" },
  assigned: { label: "Przydzielone", color: "default" },
  in_progress: { label: "W trakcie", color: "info" },
  completed: { label: "Zakończone", color: "success" },
  approved: { label: "Zatwierdzone", color: "success" },
  needs_rework: { label: "Do poprawki", color: "error" },
};
