using StayFlow.Data;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class StartHousekeepingTaskHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public StartHousekeepingTaskHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var task = await HousekeepingTaskHelper.GetMyTaskAsync(_db, _currentUser, id);

        HousekeepingRules.EnsureCanStart(task);

        task.Status = HousekeepingTaskStatuses.InProgress;
        task.StartedAt = DateTime.UtcNow;
        task.Room.CleaningStatus = "in_progress";

        await _db.SaveChangesAsync();
    }
}