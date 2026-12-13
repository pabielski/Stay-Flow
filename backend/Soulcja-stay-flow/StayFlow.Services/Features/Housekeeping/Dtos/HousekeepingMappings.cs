using StayFlow.Data.Entities;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping;

public static class HousekeepingMappings
{

    public static HousekeepingTaskDto ToDto(this HousekeepingTask task, string? assignedToName)
    {
        return new HousekeepingTaskDto
        {
            Id = task.Id,
            RoomId = task.RoomId,
            RoomNumber = task.Room.Number,
            TaskType = task.TaskType,
            Status = task.Status,
            ScheduledDate = task.ScheduledDate,
            AssignedToUserId = task.AssignedToUserId,
            AssignedToName = assignedToName,
            StartedAt = task.StartedAt,
            CompletedAt = task.CompletedAt,
            InspectionNotes = task.InspectionNotes,
            ChecklistTotal = task.HousekeepingTaskChecklistItems.Count,
            ChecklistDone = task.HousekeepingTaskChecklistItems.Count(item => item.IsDone),
        };
    }

    public static HousekeepingTaskDetailsDto ToDetailsDto(this HousekeepingTask task)
    {
        return new HousekeepingTaskDetailsDto
        {
            Id = task.Id,
            RoomNumber = task.Room.Number,
            Status = task.Status,
            ScheduledDate = task.ScheduledDate,
            StartedAt = task.StartedAt,
            InspectionNotes = task.InspectionNotes,
            Items = task.HousekeepingTaskChecklistItems
                .OrderBy(item => item.Position)
                .Select(item => new ChecklistItemDto
                {
                    Id = item.Id,
                    Position = item.Position,
                    Description = item.Description,
                    IsRequired = item.IsRequired,
                    IsDone = item.IsDone,
                })
                .ToList(),
        };
    }
}