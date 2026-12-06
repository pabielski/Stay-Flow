using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.RoomTypes.Dtos;

namespace StayFlow.Services.Features.RoomTypes.Queries;

public class GetRoomTypesHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetRoomTypesHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<RoomTypeDto>> HandleAsync(long hotelId)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        return await _db.RoomTypes
            .Where(r => r.HotelId == hotelId)
            .OrderBy(r => r.Name)
            .Select(r => r.ToDto())
            .ToListAsync();
    }
}