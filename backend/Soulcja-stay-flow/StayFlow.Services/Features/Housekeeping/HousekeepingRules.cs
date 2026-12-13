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
        if (task.Status != HousekeepingTaskStatuses.Assigned
            && task.Status != HousekeepingTaskStatuses.NeedsRework)
        {
            throw new ConflictException("Można rozpocząć tylko przydzielone zadanie albo zadanie do poprawki.");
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

    public static void EnsureCanInspect(HousekeepingTask task)
    {
        if (task.Status != HousekeepingTaskStatuses.Completed)
        {
            throw new ConflictException("Sprawdzić można tylko zakończone zadanie.");
        }
    }

    public static void EnsureValidReworkNotes(string? notes)
    {
        if (string.IsNullOrWhiteSpace(notes))
        {
            throw new ValidationException("Podaj uwagi, co trzeba poprawić.");
        }
    }
}