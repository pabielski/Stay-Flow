using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping.Queries;

public class GetHousekeepingStaffHandler
{
    private readonly StayFlowDbContext _db;
    private readonly AppIdentityDbContext _identityDb;
    private readonly ICurrentUser _currentUser;

    public GetHousekeepingStaffHandler(StayFlowDbContext db, AppIdentityDbContext identityDb, ICurrentUser currentUser)
    {
        _db = db;
        _identityDb = identityDb;
        _currentUser = currentUser;
    }

    public async Task<List<StaffMemberDto>> HandleAsync(long hotelId)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        return await HousekeepingStaffHelper.GetStaffAsync(_db, _identityDb, hotelId);
    }
}