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

        if (await _userManager.FindByEmailAsync(email) is not null)
        {
            throw new ConflictException("Użytkownik z tym adresem e-mail już istnieje.");
        }

        var hotelName = await UserCommandHelper.GetHotelNameAsync(_db, request.HotelId);

        var roles = await UserCommandHelper.GetValidRolesAsync(_identityDb, request.Roles);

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
            throw new ValidationException(UserCommandHelper.JoinErrors(createResult));
        }

        var rolesResult = await _userManager.AddToRolesAsync(user, roles);
        if (!rolesResult.Succeeded)
        {
            throw new ValidationException(UserCommandHelper.JoinErrors(rolesResult));
        }

        await transaction.CommitAsync();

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

}