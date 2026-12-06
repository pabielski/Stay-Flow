export type CleaningStatus = "dirty" | "in_progress" | "clean" | "inspected";
export type TechnicalStatus = "operational" | "needs_repair" | "out_of_order";

export type Room = {
  id: number;
  hotelId: number;
  roomTypeId: number;
  roomTypeName: string;
  number: string;
  floor: number;
  cleaningStatus: CleaningStatus;
  technicalStatus: TechnicalStatus;
  notes: string | null;
  isActive: boolean;
};

export type CreateRoomRequest = {
  hotelId: number;
  roomTypeId: number;
  number: string;
  floor: number;
  notes: string | null;
};

export type UpdateRoomRequest = Omit<CreateRoomRequest, "hotelId">;
