using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping.Commands;

public class AssignHousekeepingTaskHandler
{
    private readonly StayFlowDbContext _db;
    private readonly AppIdentityDbContext _identityDb;
    private readonly ICurrentUser _currentUser;

    public AssignHousekeepingTaskHandler(StayFlowDbContext db, AppIdentityDbContext identityDb, ICurrentUser currentUser)
    {
        _db = db;
        _identityDb = identityDb;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, AssignHousekeepingTaskRequest request)
    {
        var task = await _db.HousekeepingTasks
            .Include(t => t.Room)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task == null)
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(task.Room.HotelId))
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        HousekeepingRules.EnsureCanAssign(task);

        var staff = await HousekeepingStaffHelper.GetStaffAsync(_db, _identityDb, task.Room.HotelId);
        bool isHousekeeper = staff.Any(member => member.Id == request.UserId);
        if (!isHousekeeper)
        {
            throw new ValidationException("Wybrana osoba nie jest pokojową w tym hotelu.");
        }

        task.Status = HousekeepingTaskStatuses.Assigned;
        task.AssignedToUserId = request.UserId;
        task.AssignedByUserId = _currentUser.UserId;

        await _db.SaveChangesAsync();
    }
}