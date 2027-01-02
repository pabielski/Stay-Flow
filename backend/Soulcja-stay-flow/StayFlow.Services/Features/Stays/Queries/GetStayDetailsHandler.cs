using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Stays.Dtos;

namespace StayFlow.Services.Features.Stays.Queries;

public class GetStayDetailsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetStayDetailsHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<StayDetailsDto> HandleAsync(long id)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
            .Include(s => s.StayGuests)
                .ThenInclude(sg => sg.Guest)
            .Include(s => s.OnlineCheckIn)
                .ThenInclude(oc => oc!.TermsPage)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (stay == null)
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(stay.Room.HotelId))
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        return stay.ToDetailsDto();
    }
}