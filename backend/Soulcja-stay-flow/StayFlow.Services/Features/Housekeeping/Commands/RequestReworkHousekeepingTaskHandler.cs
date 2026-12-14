using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Rooms;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class RequestReworkHousekeepingTaskHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public RequestReworkHousekeepingTaskHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, InspectHousekeepingTaskRequest request)
    {
        HousekeepingRules.EnsureValidReworkNotes(request.Notes);

        var task = await HousekeepingTaskHelper.GetHotelTaskAsync(_db, _currentUser, id);

        HousekeepingRules.EnsureCanInspect(task);

        task.Status = HousekeepingTaskStatuses.NeedsRework;
        task.InspectedByUserId = _currentUser.UserId;
        task.InspectedAt = DateTime.UtcNow;
        task.InspectionNotes = request.Notes!.Trim();
        task.Room.CleaningStatus = RoomCleaningStatuses.Dirty;

        await _db.SaveChangesAsync();
    }
}