using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Rooms.Dtos;
using System;
using System.Collections.Generic;
using System.Diagnostics.Contracts;
using System.Text;

namespace StayFlow.Services.Features.Rooms.Queries;

public class GetRoomsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetRoomsHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
        _db = db;
        _currentUser = currentUser;
        }

    public async Task<List<RoomDto>> HandleAsync(long hotelId, long? roomTypeId)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }
        var query = _db.Rooms
           .Include(r => r.RoomType)
           .Where(r => r.HotelId == hotelId);
        if (roomTypeId is not null)
        {
            query = query.Where(r => r.RoomTypeId == roomTypeId);
        }
        return await query
         .OrderBy(r => r.Floor)
         .ThenBy(r => r.Number)
         .Select(r => r.ToDto())
         .ToListAsync();
    }
}

