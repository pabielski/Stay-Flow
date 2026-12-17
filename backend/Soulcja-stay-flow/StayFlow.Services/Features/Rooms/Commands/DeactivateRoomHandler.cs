using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using System;
using System.Collections.Generic;
using System.Text;

namespace StayFlow.Services.Features.Rooms.Commands;

public class DeactivateRoomHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public DeactivateRoomHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }
    public async Task HandleAsync(long id)
    {
        var room = await _db.Rooms.FirstOrDefaultAsync(r => r.Id == id);
        
        if (room is null)
        {
            throw new NotFoundException($"Nie znaleziono pokoju o id {id}.");
        }
        if (!_currentUser.CanAccessHotel(room.HotelId))
        {
            throw new NotFoundException($"Nie znaleziono pokoju o id {id}.");
        }
        room.IsActive = false;
        await _db.SaveChangesAsync();
    }
}

