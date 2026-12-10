import type { PaymentStatus, StayStatus } from "./types/stay";

type StatusInfo = {
  label: string;
  color: "default" | "success" | "warning" | "error" | "info";
};

export const stayStatuses: Record<StayStatus, StatusInfo> = {
  expected: { label: "Oczekuje na przyjazd", color: "info" },
  checked_in: { label: "Zameldowany", color: "success" },
  checked_out: { label: "Wymeldowany", color: "default" },
  cancelled: { label: "Anulowany", color: "error" },
};

export const paymentStatuses: Record<PaymentStatus, StatusInfo> = {
  unpaid: { label: "Nieopłacony", color: "warning" },
  paid: { label: "Opłacony", color: "success" },
  not_required: { label: "Bez płatności", color: "default" },
};
