import type { HousekeepingTaskStatus } from "./types/housekeeping";

type StatusInfo = {
  label: string;
  backgroundColor: string;
  textColor: string;
};

export const housekeepingTaskStatuses: Record<
  HousekeepingTaskStatus,
  StatusInfo
> = {
  pending: {
    label: "Do przydzielenia",
    backgroundColor: "#fdf0dc",
    textColor: "#9a5b00",
  },
  assigned: {
    label: "Do zrobienia",
    backgroundColor: "#e8eef4",
    textColor: "#24476b",
  },
  in_progress: {
    label: "W trakcie",
    backgroundColor: "#e3f0fb",
    textColor: "#1b5f99",
  },
  completed: {
    label: "Zakończone",
    backgroundColor: "#e4f2e9",
    textColor: "#3f7457",
  },
  approved: {
    label: "Zatwierdzone",
    backgroundColor: "#e4f2e9",
    textColor: "#3f7457",
  },
  needs_rework: {
    label: "Do poprawki",
    backgroundColor: "#fbe7e7",
    textColor: "#a33b3b",
  },
};
