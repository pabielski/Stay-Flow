export type HousekeepingTaskStatus =
  | "pending"
  | "assigned"
  | "in_progress"
  | "completed"
  | "approved"
  | "needs_rework";

export type HousekeepingTask = {
  id: number;
  roomId: number;
  roomNumber: string;
  taskType: string;
  status: HousekeepingTaskStatus;
  scheduledDate: string;
  assignedToUserId: number | null;
  assignedToName: string | null;
  startedAt: string | null;
  completedAt: string | null;
  inspectionNotes: string | null;
  checklistTotal: number;
  checklistDone: number;
};

export type ChecklistItem = {
  id: number;
  position: number;
  description: string;
  isRequired: boolean;
  isDone: boolean;
};

export type HousekeepingTaskDetails = {
  id: number;
  roomNumber: string;
  status: HousekeepingTaskStatus;
  scheduledDate: string;
  startedAt: string | null;
  inspectionNotes: string | null;
  items: ChecklistItem[];
};
