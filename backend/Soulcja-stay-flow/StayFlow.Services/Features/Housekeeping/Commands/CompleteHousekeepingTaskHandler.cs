using StayFlow.Data;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class CompleteHousekeepingTaskHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CompleteHousekeepingTaskHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var task = await HousekeepingTaskHelper.GetMyTaskAsync(_db, _currentUser, id);

        HousekeepingRules.EnsureCanComplete(task);

        task.Status = HousekeepingTaskStatuses.Completed;
        task.CompletedAt = DateTime.UtcNow;
        task.Room.CleaningStatus = "clean";

        await _db.SaveChangesAsync();
    }
}