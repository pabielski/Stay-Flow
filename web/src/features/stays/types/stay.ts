import type { Guest } from "../../guests/types/guest";

export type StayStatus =
  "expected" | "checked_in" | "checked_out" | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "not_required";

export type Stay = {
  id: number;
  roomId: number;
  roomNumber: string;
  primaryGuest: Guest;
  checkInDate: string;
  checkOutDate: string;
  pricePerNight: number;
  totalPrice: number;
  status: StayStatus;
  paymentStatus: PaymentStatus;
  notes: string | null;
};

export type CreateStayRequest = {
  roomId: number;
  guestId: number;
  checkInDate: string;
  checkOutDate: string;
  notes: string | null;
};

export type StayFilters = {
  status: StayStatus | null;
  from: string | null;
  to: string | null;
};

export type StayAction = "check-in" | "check-out" | "cancel";
export type UpdateStayRequest = CreateStayRequest;
