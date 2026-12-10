using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Stays.Dtos;

namespace StayFlow.Services.Features.Stays.Queries;

public class GetStaysHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetStaysHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<StayDto>> HandleAsync(long hotelId, string? status, DateOnly? from, DateOnly? to)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        if (from != null && to != null && from > to)
        {
            throw new ValidationException("Data „od” nie może być późniejsza niż data „do”.");
        }

        var query = _db.Stays
            .Include(s => s.Room)
            .Include(s => s.StayGuests)
                .ThenInclude(sg => sg.Guest)
            .Where(s => s.Room.HotelId == hotelId);

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(s => s.Status == status);
        }

        if (from != null)
        {
            DateOnly fromDate = from.Value;
            query = query.Where(s => s.CheckOutDate > fromDate);
        }

        if (to != null)
        {
            DateOnly toDate = to.Value;
            query = query.Where(s => s.CheckInDate <= toDate);
        }

        var stays = await query
            .OrderBy(s => s.CheckInDate)
            .ThenBy(s => s.Room.Number)
            .ToListAsync();

        return stays.Select(s => s.ToDto()).ToList();
    }
}