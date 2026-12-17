using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;


namespace StayFlow.Services.Features.Hotels.Commands
{

    public class UpdateHotelHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;
        public UpdateHotelHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }

        public async Task HandleAsync(long id, UpdateHotelRequest request)

        {
            if (!_currentUser.CanAccessHotel(id))
            {
                throw new NotFoundException($"Nie znaleziono hotelu o id {id}.");
            }
            var hotel = await _db.Hotels.FirstOrDefaultAsync(h => h.Id == id);

            if (hotel is null)
            {
                throw new NotFoundException($"Nie znaleziono hotelu o id {id}.");

            }

            HotelCommandHelper.ApplyTo(hotel, request);

            await HotelCommandHelper.EnsureUniqueAsync(_db, hotel.Name, hotel.City, excludeId: id);

            await HotelCommandHelper.SaveAsync(_db);


        }
    }
}
