using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class SetChecklistItemHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public SetChecklistItemHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long taskId, long itemId, SetChecklistItemRequest request)
    {
        var task = await HousekeepingTaskHelper.GetMyTaskAsync(_db, _currentUser, taskId);

        HousekeepingRules.EnsureCanToggleItem(task);

        var item = task.HousekeepingTaskChecklistItems.FirstOrDefault(i => i.Id == itemId);
        if (item == null)
        {
            throw new NotFoundException("Punkt checklisty nie istnieje.");
        }

        item.IsDone = request.IsDone;

        if (request.IsDone)
        {
            item.DoneAt = DateTime.UtcNow;
        }
        else
        {
            item.DoneAt = null;
        }

        await _db.SaveChangesAsync();
    }
}