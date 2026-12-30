using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Stays.Commands;

public class CheckInStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CheckInStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (stay == null)
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(stay.Room.HotelId))
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        var today = DateOnly.FromDateTime(DateTime.Now);
        StayRules.EnsureCanCheckIn(stay, today);

        stay.Status = StayStatuses.CheckedIn;
        stay.RoomAccessCode = RoomAccessCodeGenerator.Generate();

        stay.OnlineCheckIn = new OnlineCheckIn
        {
            Method = "manual",
            CompletedByUserId = _currentUser.UserId,
            CompletedAt = DateTime.UtcNow,
        };

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_online_check_ins_stay"
        })
        {
            throw new ConflictException("Ten pobyt został już zameldowany.");
        }
    }
}