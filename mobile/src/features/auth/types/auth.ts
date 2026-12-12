export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  expiresAt: string;
  userId: number;
  email: string;
  fullName: string;
  roles: string[];
  permissions: string[];
  hotelId: number | null;
};

export type CurrentUser = {
  userId: number;
  email: string;
  fullName: string;
  roles: string[];
  expiresAt: string;
  permissions: string[];
  hotelId: number | null;
};
