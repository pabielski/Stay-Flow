using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Guests.Dtos;

namespace StayFlow.Services.Features.Guests.Queries;

public class GetGuestsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetGuestsHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<GuestDto>> HandleAsync(long hotelId, string? search)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        var query = _db.Guests.Where(g => g.HotelId == hotelId);

        if (!string.IsNullOrWhiteSpace(search))
        {
            string pattern = "%" + search.Trim() + "%";

            query = query.Where(g =>
                EF.Functions.ILike(g.FirstName, pattern)
                || EF.Functions.ILike(g.LastName, pattern)
                || (g.Email != null && EF.Functions.ILike(g.Email, pattern)));
        }

        return await query
            .OrderBy(g => g.LastName)
            .ThenBy(g => g.FirstName)
            .Select(g => g.ToDto())
            .ToListAsync();
    }
}