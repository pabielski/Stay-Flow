using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Users.Commands;

public class UpdateUserHandler
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly AppIdentityDbContext _identityDb;
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public UpdateUserHandler(
        UserManager<ApplicationUser> userManager,
        AppIdentityDbContext identityDb,
        StayFlowDbContext db,
        ICurrentUser currentUser)
    {
        _userManager = userManager;
        _identityDb = identityDb;
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, UpdateUserRequest request)
    {
        var user = await UserCommandHelper.GetUserAsync(_userManager, id);

        await UserCommandHelper.GetHotelNameAsync(_db, request.HotelId);

        var roles = await UserCommandHelper.GetValidRolesAsync(_identityDb, request.Roles);

        var currentRoles = await _userManager.GetRolesAsync(user);
        UserRules.EnsureCanChangeRoles(user.Id, _currentUser.UserId, currentRoles, roles);


        user.FirstName = request.FirstName.Trim();
        user.LastName = request.LastName.Trim();
        user.HotelId = request.HotelId;
        // updated_at is set by the database trigger, not here.

        var rolesToRemove = currentRoles.Except(roles).ToList();
        var rolesToAdd = roles.Except(currentRoles).ToList();

        await using var transaction = await _identityDb.Database.BeginTransactionAsync();

        var updateResult = await _userManager.UpdateAsync(user);
        if (!updateResult.Succeeded)
        {
            throw new ValidationException(UserCommandHelper.JoinErrors(updateResult));
        }

        if (rolesToRemove.Count > 0)
        {
            var removeResult = await _userManager.RemoveFromRolesAsync(user, rolesToRemove);
            if (!removeResult.Succeeded)
            {
                throw new ValidationException(UserCommandHelper.JoinErrors(removeResult));
            }
        }

        if (rolesToAdd.Count > 0)
        {
            var addResult = await _userManager.AddToRolesAsync(user, rolesToAdd);
            if (!addResult.Succeeded)
            {
                throw new ValidationException(UserCommandHelper.JoinErrors(addResult));
            }
        }

        await transaction.CommitAsync();
    }

 
}