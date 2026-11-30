using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Features.Users.Dtos;

namespace StayFlow.Services.Features.Users.Queries;

public class GetUsersHandler
{
    private readonly AppIdentityDbContext _identityDb;
    private readonly StayFlowDbContext _db;

    public GetUsersHandler(AppIdentityDbContext identityDb, StayFlowDbContext db)
    {
        _identityDb = identityDb;
        _db = db;
    }

    public async Task<List<UserDto>> HandleAsync()
    {
        // 1. Users
        var users = await _identityDb.Users
            .OrderBy(u => u.LastName)
            .ThenBy(u => u.FirstName)
            .ToListAsync();

        // 2. Get user roles
        var userRoles = await (
            from userRole in _identityDb.UserRoles
            join role in _identityDb.Roles on userRole.RoleId equals role.Id
            select new { userRole.UserId, RoleName = role.Name! }
        ).ToListAsync();

        var rolesByUser = userRoles.ToLookup(x => x.UserId, x => x.RoleName);

        // 3. Get hotel names
        var hotelNames = await _db.Hotels
            .ToDictionaryAsync(h => h.Id, h => h.Name);

        // 4. Put everything together
        return users.Select(u => new UserDto
        {
            Id = u.Id,
            Email = u.Email!,
            FirstName = u.FirstName,
            LastName = u.LastName,
            HotelId = u.HotelId,
            HotelName = u.HotelId is long hotelId ? hotelNames.GetValueOrDefault(hotelId) : null,
            IsActive = u.IsActive,
            LastLoginAt = u.LastLoginAt,
            Roles = rolesByUser[u.Id].ToList()
        }).ToList();
    }
}