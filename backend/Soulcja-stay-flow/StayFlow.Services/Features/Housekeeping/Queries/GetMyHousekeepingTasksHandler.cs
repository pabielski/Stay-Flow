using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping.Queries;

public class GetMyHousekeepingTasksHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetMyHousekeepingTasksHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<HousekeepingTaskDto>> HandleAsync()
    {
        var tasks = await _db.HousekeepingTasks
            .Include(t => t.Room)
            .Include(t => t.HousekeepingTaskChecklistItems)
            .Where(t => t.AssignedToUserId == _currentUser.UserId)
            .Where(t => t.Status == HousekeepingTaskStatuses.Assigned
                || t.Status == HousekeepingTaskStatuses.InProgress
                || t.Status == HousekeepingTaskStatuses.NeedsRework)
            .OrderBy(t => t.ScheduledDate)
            .ThenBy(t => t.Room.Number)
            .ToListAsync();

        return tasks.Select(t => t.ToDto(assignedToName: null)).ToList();
    }
}