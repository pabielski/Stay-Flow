import type { CleaningStatus, TechnicalStatus } from "./types/room";

type StatusInfo = {
  label: string;
  color: "default" | "success" | "warning" | "error" | "info";
};

export const cleaningStatuses: Record<CleaningStatus, StatusInfo> = {
  dirty: { label: "Do sprzątania", color: "warning" },
  in_progress: { label: "Sprzątanie w toku", color: "info" },
  clean: { label: "Posprzątany", color: "success" },
  inspected: { label: "Sprawdzony", color: "success" },
};

export const technicalStatuses: Record<TechnicalStatus, StatusInfo> = {
  operational: { label: "Sprawny", color: "default" },
  needs_repair: { label: "Wymaga naprawy", color: "warning" },
  out_of_order: { label: "Wyłączony", color: "error" },
};
