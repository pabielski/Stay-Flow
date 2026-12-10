using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Stays.Commands;

public class CheckOutStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CheckOutStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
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

        StayRules.EnsureCanCheckOut(stay);

        stay.Status = StayStatuses.CheckedOut;

        stay.CheckedOutAt = DateTime.UtcNow;

        stay.Room.CleaningStatus = "dirty";

        await _db.SaveChangesAsync();
    }
}