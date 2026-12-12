using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping.Queries;

public class GetHousekeepingTasksHandler
{
    private readonly StayFlowDbContext _db;
    private readonly AppIdentityDbContext _identityDb;
    private readonly ICurrentUser _currentUser;

    public GetHousekeepingTasksHandler(StayFlowDbContext db, AppIdentityDbContext identityDb, ICurrentUser currentUser)
    {
        _db = db;
        _identityDb = identityDb;
        _currentUser = currentUser;
    }

    public async Task<List<HousekeepingTaskDto>> HandleAsync(long hotelId, string? status, DateOnly? date)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        var query = _db.HousekeepingTasks
            .Include(t => t.Room)
            .Include(t => t.HousekeepingTaskChecklistItems)
            .Where(t => t.Room.HotelId == hotelId);

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(t => t.Status == status);
        }

        if (date != null)
        {
            DateOnly scheduledDate = date.Value;
            query = query.Where(t => t.ScheduledDate == scheduledDate);
        }

        var tasks = await query
            .OrderByDescending(t => t.ScheduledDate)
            .ThenBy(t => t.Room.Number)
            .ToListAsync();

        List<long> assigneeIds = tasks
            .Where(t => t.AssignedToUserId != null)
            .Select(t => t.AssignedToUserId!.Value)
            .Distinct()
            .ToList();

        Dictionary<long, string> namesById = await _identityDb.Users
            .Where(u => assigneeIds.Contains(u.Id))
            .ToDictionaryAsync(u => u.Id, u => u.FirstName + " " + u.LastName);

        return tasks
            .Select(t =>
            {
                string? assignedToName = null;
                if (t.AssignedToUserId != null && namesById.ContainsKey(t.AssignedToUserId.Value))
                {
                    assignedToName = namesById[t.AssignedToUserId.Value];
                }
                return t.ToDto(assignedToName);
            })
            .ToList();
    }
}