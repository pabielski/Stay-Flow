export type User = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  hotelId: number | null;
  hotelName: string | null;
  isActive: boolean;
  lastLoginAt: string | null;
  roles: string[];
};

export type CreateUserRequest = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  hotelId: number | null;
  roles: string[];
};
export type UpdateUserRequest = {
  firstName: string;
  lastName: string;
  hotelId: number | null;
  roles: string[];
};
