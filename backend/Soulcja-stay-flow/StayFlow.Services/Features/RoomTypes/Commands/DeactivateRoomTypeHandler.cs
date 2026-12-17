using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;


namespace StayFlow.Services.Features.RoomTypes.Commands
{
    public class DeactivateRoomTypeHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;

        public DeactivateRoomTypeHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }

        public async Task HandleAsync(long id)
        {
            var roomType = await _db.RoomTypes.FirstOrDefaultAsync(r => r.Id == id);
            if (roomType is null)
            {
                throw new NotFoundException($"Nie znaleziono typu pokoju o id {id}.");
            }
            if (!_currentUser.CanAccessHotel(roomType.HotelId))
            {
                throw new NotFoundException($"Nie znaleziono typu pokoju o id {id}.");
            }

            roomType.IsActive = false;
            await _db.SaveChangesAsync();

        }
    }
}
