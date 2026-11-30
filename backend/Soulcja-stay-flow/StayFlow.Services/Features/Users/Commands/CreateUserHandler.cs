using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Users.Dtos;

namespace StayFlow.Services.Features.Users.Commands;

public class CreateUserHandler
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly AppIdentityDbContext _identityDb;
    private readonly StayFlowDbContext _db;

    public CreateUserHandler(
        UserManager<ApplicationUser> userManager,
        AppIdentityDbContext identityDb,
        StayFlowDbContext db)
    {
        _userManager = userManager;
        _identityDb = identityDb;
        _db = db;
    }

    public async Task<UserDto> HandleAsync(CreateUserRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var roles = request.Roles.Select(r => r.Trim()).Distinct().ToList();

        // 1. Czy e-mail jest wolny?
        if (await _userManager.FindByEmailAsync(email) is not null)
        {
            throw new ConflictException("Użytkownik z tym adresem e-mail już istnieje.");
        }

        // 2. Czy hotel istnieje?
        string? hotelName = null;

        if (request.HotelId is long hotelId)
        {
            hotelName = await _db.Hotels
                .Where(h => h.Id == hotelId && h.IsActive)
                .Select(h => h.Name)
                .FirstOrDefaultAsync();

            if (hotelName is null)
            {
                throw new ValidationException("Wskazany hotel nie istnieje albo jest nieaktywny.");
            }
        }

        // 3. Czy wszystkie role istnieją?
        var existingRoles = await _identityDb.Roles
            .Where(r => roles.Contains(r.Name!))
            .Select(r => r.Name!)
            .ToListAsync();

        var missingRoles = roles.Except(existingRoles).ToList();

        if (missingRoles.Count > 0)
        {
            throw new ValidationException($"Role: {string.Join(", ", missingRoles)} nie istnieją.");
        }

        // 4–5. Utworzenie użytkownika i przypisanie ról, razem albo wcale
        var user = new ApplicationUser
        {
            UserName = email,
            Email = email,
            EmailConfirmed = true,
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            HotelId = request.HotelId
        };

        await using var transaction = await _identityDb.Database.BeginTransactionAsync();

        var createResult = await _userManager.CreateAsync(user, request.Password);
        if (!createResult.Succeeded)
        {
            throw new ValidationException(JoinErrors(createResult));
        }

        var rolesResult = await _userManager.AddToRolesAsync(user, roles);
        if (!rolesResult.Succeeded)
        {
            throw new ValidationException(JoinErrors(rolesResult));
        }

        await transaction.CommitAsync();

        // 6. Wynik
        return new UserDto
        {
            Id = user.Id,
            Email = email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            HotelId = user.HotelId,
            HotelName = hotelName,
            IsActive = user.IsActive,
            LastLoginAt = null,
            Roles = roles
        };
    }

    private static string JoinErrors(IdentityResult result) =>
        string.Join(" ", result.Errors.Select(e => e.Description));
}