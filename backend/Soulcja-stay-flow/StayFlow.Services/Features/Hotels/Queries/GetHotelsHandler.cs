using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Hotels.Dtos;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;
namespace StayFlow.Services.Features.Hotels.Queries;

public class GetHotelsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetHotelsHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<HotelDto>> HandleAsync()
    {
        var query = _db.Hotels.AsQueryable();
        if (!_currentUser.HasPermission(Permissions.HotelsAll))
        {
            var hotelId = _currentUser.HotelId;

            if (hotelId is null)
            {
                return [];
            }

            query = query.Where(h => h.Id == hotelId);
        }

        return await query
            .OrderBy(h => h.Name)
            .Select(h => h.ToDto())
            .ToListAsync();
    }
}