using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Guests.Dtos;

namespace StayFlow.Services.Features.Guests.Commands;

public class CreateGuestHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CreateGuestHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<GuestDto> HandleAsync(CreateGuestRequest request)
    {
        if (!_currentUser.CanAccessHotel(request.HotelId))
        {
            throw new ForbiddenException("Nie masz dostępu do tego hotelu.");
        }

        bool hotelIsActive = await _db.Hotels.AnyAsync(h => h.Id == request.HotelId && h.IsActive);
        if (!hotelIsActive)
        {
            throw new ValidationException("Wybrany hotel nie istnieje lub jest nieaktywny.");
        }

        var guest = new Guest();
        guest.HotelId = request.HotelId;
        GuestCommandHelper.ApplyTo(guest, request);

        await GuestCommandHelper.EnsureUniqueEmailAsync(_db, hotelId: guest.HotelId, email: guest.Email, excludeId: null);

        _db.Guests.Add(guest);
        await GuestCommandHelper.SaveAsync(_db);

        return guest.ToDto();
    }
}