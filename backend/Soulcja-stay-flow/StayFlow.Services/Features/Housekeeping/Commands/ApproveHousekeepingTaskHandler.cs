using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Rooms;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class ApproveHousekeepingTaskHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public ApproveHousekeepingTaskHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, InspectHousekeepingTaskRequest request)
    {
        var task = await HousekeepingTaskHelper.GetHotelTaskAsync(_db, _currentUser, id);

        HousekeepingRules.EnsureCanInspect(task);

        string? notes = null;
        if (!string.IsNullOrWhiteSpace(request.Notes))
        {
            notes = request.Notes.Trim();
        }

        task.Status = HousekeepingTaskStatuses.Approved;
        task.InspectedByUserId = _currentUser.UserId;
        task.InspectedAt = DateTime.UtcNow;
        task.InspectionNotes = notes;
        task.Room.CleaningStatus = RoomCleaningStatuses.Inspected;

        await _db.SaveChangesAsync();
    }
}