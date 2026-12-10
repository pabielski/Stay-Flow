using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Guests.Commands;

public class UpdateGuestHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public UpdateGuestHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, UpdateGuestRequest request)
    {
        var guest = await _db.Guests.FirstOrDefaultAsync(g => g.Id == id);
        if (guest == null)
        {
            throw new NotFoundException("Gość nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(guest.HotelId))
        {
            throw new NotFoundException("Gość nie istnieje.");
        }

        GuestCommandHelper.ApplyTo(guest, request);

        await GuestCommandHelper.EnsureUniqueEmailAsync(_db, hotelId: guest.HotelId, email: guest.Email, excludeId: guest.Id);

        await GuestCommandHelper.SaveAsync(_db);
    }
}