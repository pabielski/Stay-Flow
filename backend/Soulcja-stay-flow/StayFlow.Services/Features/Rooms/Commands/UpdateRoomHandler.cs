using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Rooms.Commands;

public class UpdateRoomHandler
{
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;

        public UpdateRoomHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }
    public async Task HandleAsync(long id, UpdateRoomRequest request)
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
        RoomCommandHelper.ApplyTo(room,request);
        
        await RoomCommandHelper.EnsureRoomTypeAsync(_db, room.HotelId, room.RoomTypeId);
        await RoomCommandHelper.EnsureUniqueAsync(_db, room.Number, room.HotelId, excludeId: id);
        await RoomCommandHelper.SaveAsync(_db);
    }
}

