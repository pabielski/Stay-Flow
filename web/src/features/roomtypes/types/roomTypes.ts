export type RoomType = {
  id: number;
  hotelId: number;
  name: string;
  description: string | null;
  maxOccupancy: number;
  sizeM2: number;
  pricePerNight: number;
  isActive: boolean;
};

export type CreateRoomTypeRequest = {
  hotelId: number;
  name: string;
  description: string | null;
  maxOccupancy: number;
  sizeM2: number;
  pricePerNight: number;
};

export type UpdateRoomTypeRequest = Omit<CreateRoomTypeRequest, "hotelId">;
