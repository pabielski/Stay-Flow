using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Rooms.Dtos;
using Microsoft.EntityFrameworkCore;
using StayFlow.Data.Entities;


namespace StayFlow.Services.Features.Rooms.Commands
{
    public class CreateRoomHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;

        public CreateRoomHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }
        public async Task<RoomDto> HandleAsync(CreateRoomRequest request)
        {
            if (!_currentUser.CanAccessHotel(request.HotelId))
            {
                throw new ForbiddenException("Brak dostępu do tego hotelu");
            }
            var hotelExists = await _db.Hotels.AnyAsync(h => h.Id == request.HotelId && h.IsActive);
            if (!hotelExists)
            {
                throw new ValidationException("Wskazany hotel nie istnieje lub jest nieaktywny.");
            }
          
            var room = new Room();
            room.HotelId=request.HotelId;
            RoomCommandHelper.ApplyTo(room, request);
            await RoomCommandHelper.EnsureUniqueAsync(_db, room.Number, room.HotelId);
            await RoomCommandHelper.EnsureRoomTypeAsync(_db, room.HotelId, room.RoomTypeId);

            _db.Rooms.Add(room);
            await RoomCommandHelper.SaveAsync(_db);

            // ToDto reads room.RoomType.Name, which EF does not load on Add.
            await _db.Entry(room).Reference(r => r.RoomType).LoadAsync();
            return room.ToDto();
        }
    }
}
