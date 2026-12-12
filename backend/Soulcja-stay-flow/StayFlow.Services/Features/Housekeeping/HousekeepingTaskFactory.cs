using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;

namespace StayFlow.Services.Features.Housekeeping;


public static class HousekeepingTaskFactory
{
    public static async Task AddDepartureTaskAsync(StayFlowDbContext db, Stay stay, DateOnly today)
    {
        var template = await db.ChecklistTemplates
            .Include(t => t.ChecklistTemplateItems)
            .Where(t => t.HotelId == stay.Room.HotelId && t.TaskType == "departure" && t.IsActive)
            .OrderByDescending(t => t.Id)
            .FirstOrDefaultAsync();

        var task = new HousekeepingTask
        {
            Room = stay.Room,
            Stay = stay,
            ChecklistTemplate = template, // null = hotel without a template - task without a checklist
            TaskType = "departure",
            Status = HousekeepingTaskStatuses.Pending,
            ScheduledDate = today,
        };

        if (template != null)
        {
            foreach (var templateItem in template.ChecklistTemplateItems.OrderBy(item => item.Position))
            {
                task.HousekeepingTaskChecklistItems.Add(new HousekeepingTaskChecklistItem
                {
                    Position = templateItem.Position,
                    Description = templateItem.Description,
                    IsRequired = templateItem.IsRequired,
                    IsDone = false,
                });
            }
        }

        db.HousekeepingTasks.Add(task);
    }
}