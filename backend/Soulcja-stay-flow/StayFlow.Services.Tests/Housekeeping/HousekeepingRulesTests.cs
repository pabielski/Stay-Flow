using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping;

namespace StayFlow.Services.Tests.Housekeeping;

public class HousekeepingRulesTests
{
    private static HousekeepingTask CreateTask(string status)
    {
        return new HousekeepingTask { Status = status };
    }

    private static HousekeepingTaskChecklistItem CreateItem(bool isRequired, bool isDone)
    {
        return new HousekeepingTaskChecklistItem
        {
            Description = "Test",
            IsRequired = isRequired,
            IsDone = isDone,
        };
    }

    [Fact]
    public void EnsureCanAssign_PendingTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanAssign(CreateTask(HousekeepingTaskStatuses.Pending));
    }

    [Fact]
    public void EnsureCanAssign_AssignedTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanAssign(CreateTask(HousekeepingTaskStatuses.Assigned));
    }

    [Fact]
    public void EnsureCanAssign_InProgressTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanAssign(CreateTask(HousekeepingTaskStatuses.InProgress)));
    }

    [Fact]
    public void EnsureCanStart_AssignedTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanStart(CreateTask(HousekeepingTaskStatuses.Assigned));
    }

    [Fact]
    public void EnsureCanStart_PendingTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanStart(CreateTask(HousekeepingTaskStatuses.Pending)));
    }

    [Fact]
    public void EnsureCanToggleItem_InProgressTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanToggleItem(CreateTask(HousekeepingTaskStatuses.InProgress));
    }

    [Fact]
    public void EnsureCanToggleItem_CompletedTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanToggleItem(CreateTask(HousekeepingTaskStatuses.Completed)));
    }

    [Fact]
    public void EnsureCanComplete_AllRequiredDone_OptionalNotDone_DoesNotThrow()
    {
        var task = CreateTask(HousekeepingTaskStatuses.InProgress);
        task.HousekeepingTaskChecklistItems.Add(CreateItem(isRequired: true, isDone: true));
        task.HousekeepingTaskChecklistItems.Add(CreateItem(isRequired: false, isDone: false));

        HousekeepingRules.EnsureCanComplete(task);
    }

    [Fact]
    public void EnsureCanComplete_RequiredNotDone_ThrowsConflict()
    {
        var task = CreateTask(HousekeepingTaskStatuses.InProgress);
        task.HousekeepingTaskChecklistItems.Add(CreateItem(isRequired: true, isDone: true));
        task.HousekeepingTaskChecklistItems.Add(CreateItem(isRequired: true, isDone: false));

        Assert.Throws<ConflictException>(() => HousekeepingRules.EnsureCanComplete(task));
    }

    [Fact]
    public void EnsureCanComplete_NoChecklist_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanComplete(CreateTask(HousekeepingTaskStatuses.InProgress));
    }

    [Fact]
    public void EnsureCanComplete_AssignedTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanComplete(CreateTask(HousekeepingTaskStatuses.Assigned)));
    }

    [Fact]
    public void EnsureCanStart_NeedsReworkTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanStart(CreateTask(HousekeepingTaskStatuses.NeedsRework));
    }

    [Fact]
    public void EnsureCanInspect_CompletedTask_DoesNotThrow()
    {
        HousekeepingRules.EnsureCanInspect(CreateTask(HousekeepingTaskStatuses.Completed));
    }

    [Fact]
    public void EnsureCanInspect_InProgressTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanInspect(CreateTask(HousekeepingTaskStatuses.InProgress)));
    }

    [Fact]
    public void EnsureCanInspect_ApprovedTask_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            HousekeepingRules.EnsureCanInspect(CreateTask(HousekeepingTaskStatuses.Approved)));
    }

    [Fact]
    public void EnsureValidReworkNotes_WithText_DoesNotThrow()
    {
        HousekeepingRules.EnsureValidReworkNotes("Brak ręczników w łazience");
    }

    [Fact]
    public void EnsureValidReworkNotes_Null_ThrowsValidation()
    {
        Assert.Throws<ValidationException>(() => HousekeepingRules.EnsureValidReworkNotes(null));
    }

    [Fact]
    public void EnsureValidReworkNotes_OnlySpaces_ThrowsValidation()
    {
        Assert.Throws<ValidationException>(() => HousekeepingRules.EnsureValidReworkNotes("   "));
    }
}