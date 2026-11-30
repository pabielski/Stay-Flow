using Microsoft.AspNetCore.Identity;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Auth.Dtos;
using Microsoft.EntityFrameworkCore;       
using StayFlow.Data;

namespace StayFlow.Services.Features.Auth.Commands;

public class LoginHandler
{
    private const string InvalidCredentialsMessage = "Nieprawidłowy e-mail lub hasło.";

    private readonly UserManager<ApplicationUser> _userManager;
    private readonly AppIdentityDbContext _identityDb;   
    private readonly StayFlowDbContext _db;
    private readonly ITokenService _tokenService;
    public LoginHandler(UserManager<ApplicationUser> userManager, AppIdentityDbContext identityDb, StayFlowDbContext db, ITokenService tokenService)
    {
        _userManager = userManager;
        _identityDb = identityDb;
        _db = db;
        _tokenService = tokenService;
    }

    public async Task<LoginResponse> HandleAsync(LoginRequest request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email.Trim());

        if (user is null || !user.IsActive)
        {
            throw new UnauthorizedException(InvalidCredentialsMessage);
        }

        var passwordIsValid = await _userManager.CheckPasswordAsync(user, request.Password);

        if (!passwordIsValid)
        {
            throw new UnauthorizedException(InvalidCredentialsMessage);
        }

        user.LastLoginAt = DateTime.UtcNow;
        await _userManager.UpdateAsync(user);

        var roles = await _userManager.GetRolesAsync(user);
        var permissions = await GetPermissionsAsync(user.Id);
        var (token, expiresAt) = _tokenService.CreateToken(user, roles, permissions);

        return new LoginResponse
        {
            AccessToken = token,
            ExpiresAt = expiresAt,
            UserId = user.Id,
            FullName = $"{user.FirstName} {user.LastName}",
            Email = user.Email!,
            HotelId = user.HotelId,
            Roles = roles.ToList(),
            Permissions = permissions
        };
    }
    private async Task<List<string>> GetPermissionsAsync(long userId)
    {
        var roleIds = await _identityDb.UserRoles
            .Where(ur => ur.UserId == userId)
            .Select(ur => ur.RoleId)
            .ToListAsync();

        return await _db.RolePermissions
            .Where(rp => roleIds.Contains(rp.RoleId))
            .Select(rp => rp.Permission.Code)
            .Distinct()
            .ToListAsync();
    }
}