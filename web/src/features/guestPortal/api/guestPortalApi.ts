import { apiFetch } from "../../../lib/http";
import type {
  GuestPortal,
  SubmitOnlineCheckInRequest,
} from "../types/guestPortal";

export const guestPortalKeys = {
  detail: (token: string) => ["guestPortal", token] as const,
};

export function getGuestPortal(token: string): Promise<GuestPortal> {
  return apiFetch<GuestPortal>(`/api/portal/${token}`);
}

export function submitOnlineCheckIn(
  token: string,
  request: SubmitOnlineCheckInRequest,
): Promise<void> {
  return apiFetch<void>(`/api/portal/${token}/check-in`, {
    method: "POST",
    body: JSON.stringify(request),
  });
}
