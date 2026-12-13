import type { HousekeepingTaskStatus } from "./types/housekeeping";

type StatusInfo = {
  label: string;
  color: "default" | "primary" | "success" | "warning" | "error" | "info";
};

export const housekeepingTaskStatuses: Record<
  HousekeepingTaskStatus,
  StatusInfo
> = {
  pending: { label: "Do przydzielenia", color: "warning" },
  assigned: { label: "Przydzielone", color: "default" },
  in_progress: { label: "W trakcie", color: "info" },
  completed: { label: "Do sprawdzenia", color: "primary" },
  approved: { label: "Sprawdzone", color: "success" },
  needs_rework: { label: "Do poprawki", color: "error" },
};
