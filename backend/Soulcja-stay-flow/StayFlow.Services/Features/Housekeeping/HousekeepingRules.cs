using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping;

public static class HousekeepingRules
{
    public static void EnsureCanAssign(HousekeepingTask task)
    {
        if (task.Status != HousekeepingTaskStatuses.Pending
            && task.Status != HousekeepingTaskStatuses.Assigned)
        {
            throw new ConflictException("Można przydzielić tylko zadanie, które nie zostało jeszcze rozpoczęte.");
        }
    }

    public static void EnsureCanStart(HousekeepingTask task)
    {
        if (task.Status != HousekeepingTaskStatuses.Assigned)
        {
            throw new ConflictException("Można rozpocząć tylko przydzielone zadanie.");
        }
    }

    public static void EnsureCanToggleItem(HousekeepingTask task)
    {
        if (task.Status != HousekeepingTaskStatuses.InProgress)
        {
            throw new ConflictException("Punkty checklisty można odhaczać tylko w trakcie sprzątania.");
        }
    }

    public static void EnsureCanComplete(HousekeepingTask task)
    {
        if (task.Status != HousekeepingTaskStatuses.InProgress)
        {
            throw new ConflictException("Można zakończyć tylko rozpoczęte zadanie.");
        }

        int missingRequiredItems = task.HousekeepingTaskChecklistItems
            .Count(item => item.IsRequired && !item.IsDone);

        if (missingRequiredItems > 0)
        {
            throw new ConflictException(
                "Nie odhaczono wszystkich wymaganych punktów checklisty (brakuje: " + missingRequiredItems + ").");
        }
    }
}