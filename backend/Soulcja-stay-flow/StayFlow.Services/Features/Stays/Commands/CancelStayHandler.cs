using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Stays.Commands;

public class CancelStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CancelStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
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

        StayRules.EnsureCanCancel(stay);

        stay.Status = StayStatuses.Cancelled;

        await _db.SaveChangesAsync();
    }
}