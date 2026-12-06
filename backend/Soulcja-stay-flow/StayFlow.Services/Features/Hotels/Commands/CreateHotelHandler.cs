using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Hotels.Dtos;


namespace StayFlow.Services.Features.Hotels.Commands
{
    public class CreateHotelHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;
        public CreateHotelHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }
        public async Task<HotelDto> HandleAsync(CreateHotelRequest request)
        {
            if (!_currentUser.HasPermission(Permissions.HotelsAll))
            {
                throw new ForbiddenException("Tylko administrator może dodawać hotele.");
            }
            var hotel = new Hotel();
            HotelCommandHelper.ApplyTo(hotel, request);

            await HotelCommandHelper.EnsureUniqueAsync(_db, hotel.Name, hotel.City);

            _db.Hotels.Add(hotel);
            await HotelCommandHelper.SaveAsync(_db);

            return hotel.ToDto();



        }

    }

}
