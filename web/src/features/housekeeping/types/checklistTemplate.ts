export type HousekeepingTaskType = "departure" | "stay_over";

export type ChecklistTemplateItem = {
  id: number;
  position: number;
  description: string;
  isRequired: boolean;
};

export type ChecklistTemplate = {
  id: number;
  hotelId: number;
  name: string;
  taskType: HousekeepingTaskType;
  isActive: boolean;
  items: ChecklistTemplateItem[];
};

export type ChecklistTemplateItemRequest = {
  description: string;
  isRequired: boolean;
};

export type UpdateChecklistTemplateRequest = {
  name: string;
  taskType: HousekeepingTaskType;
  items: ChecklistTemplateItemRequest[];
};

export type CreateChecklistTemplateRequest = UpdateChecklistTemplateRequest & {
  hotelId: number;
};
