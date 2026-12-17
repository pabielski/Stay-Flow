using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Hotels.Dtos;

namespace StayFlow.Services.Features.Hotels.Queries
{
    public class GetHotelByIdHandler
    {
        private readonly StayFlowDbContext _db;
        private readonly ICurrentUser _currentUser;

        public GetHotelByIdHandler(StayFlowDbContext db, ICurrentUser currentUser)
        {
            _db = db;
            _currentUser = currentUser;
        }
        public async Task<HotelDto> HandleAsync(long id)
        {
            if (!_currentUser.CanAccessHotel(id))
            {
                throw new NotFoundException($"Nie znaleziono hotelu o id {id}.");
            }

            var hotel = await _db.Hotels
                .Where(h => h.Id == id)
                .Select(h => h.ToDto())
                .FirstOrDefaultAsync();

            if (hotel is null)
            {
                throw new NotFoundException($"Nie znaleziono hotelu o id {id}.");
            }

            return hotel;
        }




    }
}
