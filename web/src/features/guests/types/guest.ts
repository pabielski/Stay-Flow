export type Guest = {
  id: number;
  hotelId: number;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
};

export type UpdateGuestRequest = {
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
};

export type CreateGuestRequest = UpdateGuestRequest & {
  hotelId: number;
};
