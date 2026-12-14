using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Users.Commands;

internal static class UserCommandHelper
{
    public static async Task<string?> GetHotelNameAsync(StayFlowDbContext db, long? hotelId)
    {
        if (hotelId is null)
        {
            return null;
        }

        var hotelName = await db.Hotels
            .Where(h => h.Id == hotelId.Value && h.IsActive)
            .Select(h => h.Name)
            .FirstOrDefaultAsync();

        if (hotelName is null)
        {
            throw new ValidationException("Wskazany hotel nie istnieje albo jest nieaktywny.");
        }

        return hotelName;
    }

    public static async Task<List<string>> GetValidRolesAsync(AppIdentityDbContext identityDb, List<string> requestRoles)
    {
        var roles = requestRoles.Select(r => r.Trim()).Distinct().ToList();

        var existingRoles = await identityDb.Roles
            .Where(r => roles.Contains(r.Name!))
            .Select(r => r.Name!)
            .ToListAsync();

        var missingRoles = roles.Except(existingRoles).ToList();
        if (missingRoles.Count > 0)
        {
            throw new ValidationException($"Role: {string.Join(", ", missingRoles)} nie istnieją.");
        }

        return roles;
    }

    public static string JoinErrors(IdentityResult result)
    {
        return string.Join(" ", result.Errors.Select(e => e.Description));
    }
    public static async Task<ApplicationUser> GetUserAsync(UserManager<ApplicationUser> userManager, long id)
    {
        var user = await userManager.FindByIdAsync(id.ToString());
        if (user is null)
        {
            throw new NotFoundException("Użytkownik nie istnieje.");
        }

        return user;
    }
}