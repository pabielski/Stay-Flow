using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.RoomTypes.Dtos;
using StayFlow.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace StayFlow.Services.Features.RoomTypes.Commands
{
    public class CreateRoomTypeHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;
        public CreateRoomTypeHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }
        public async Task<RoomTypeDto> HandleAsync(CreateRoomTypeRequest request)
        {
            if (!_currentUser.CanAccessHotel(request.HotelId))
            {
                throw new ForbiddenException("Brak dostępu do tego hotelu");
            }
            var hotelExists = await _db.Hotels.AnyAsync(h => h.Id == request.HotelId && h.IsActive);

            if (!hotelExists)
            {
                throw new ValidationException("Wskazany hotel nie istnieje albo jest nieaktywny.");
            }
            var roomType = new RoomType();
            roomType.HotelId = request.HotelId;
            RoomTypeCommandHelper.ApplyTo(roomType, request);
            await RoomTypeCommandHelper.EnsureUniqueAsync(_db, roomType.Name, roomType.HotelId);


            _db.RoomTypes.Add(roomType);
            await RoomTypeCommandHelper.SaveAsync(_db);

            return roomType.ToDto();
        }
    }




}
