using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping;

internal static class HousekeepingStaffHelper
{
    public static async Task<List<StaffMemberDto>> GetStaffAsync(
        StayFlowDbContext db,
        AppIdentityDbContext identityDb,
        long hotelId)
    {
        List<long> roleIds = await db.RolePermissions
            .Where(rp => rp.Permission.Code == Permissions.HousekeepingWork)
            .Select(rp => rp.RoleId)
            .ToListAsync();

        var users = await identityDb.Users
            .Where(u => u.HotelId == hotelId && u.IsActive)
            .Where(u => identityDb.UserRoles.Any(ur => ur.UserId == u.Id && roleIds.Contains(ur.RoleId)))
            .OrderBy(u => u.LastName)
            .ThenBy(u => u.FirstName)
            .ToListAsync();

        return users
            .Select(u => new StaffMemberDto
            {
                Id = u.Id,
                FullName = u.FirstName + " " + u.LastName,
            })
            .ToList();
    }
}