import type { Guest } from "../../guests/types/guest";
import type { StayStatus } from "../../stays/types/stay";

export type PaymentMethod = "blik" | "offline";
export type RoomAccessStatus = {
  isCheckedIn: boolean;
  isPaid: boolean;
  isRoomReady: boolean;
  isCheckInTimeReached: boolean;
  canShowCode: boolean;
};

export type GuestPortalDocument = {
  id: number;
  title: string;
  content: string;
};

export type GuestPortal = {
  hotelName: string;
  hotelCity: string;
  hotelAddress: string;
  hotelPhone: string | null;
  hotelCheckInTime: string;

  checkInDate: string;
  checkOutDate: string;
  status: StayStatus;
  primaryGuest: Guest;

  canCheckInOnline: boolean;
  checkInBlockReason: string | null;
  terms: GuestPortalDocument | null;
  privacyPolicy: GuestPortalDocument | null;
  totalPrice: number;

  accessStatus: RoomAccessStatus;
  roomNumber: string | null;
  roomAccessCode: string | null;
};

export type SubmitOnlineCheckInRequest = {
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  termsPageId: number;
  acceptTerms: boolean;
  estimatedArrivalTime: string | null;
  guestNotes: string | null;
  paymentMethod: PaymentMethod | null;
};
