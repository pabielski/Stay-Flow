using Microsoft.AspNetCore.Identity;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Users.Commands;

public class DeactivateUserHandler
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ICurrentUser _currentUser;

    public DeactivateUserHandler(UserManager<ApplicationUser> userManager, ICurrentUser currentUser)
    {
        _userManager = userManager;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var user = await UserCommandHelper.GetUserAsync(_userManager, id);

        UserRules.EnsureCanChangeActiveStatus(user.Id, _currentUser.UserId);

        user.IsActive = false;
        // updated_at is set by the database trigger, not here.

        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded)
        {
            throw new ValidationException(UserCommandHelper.JoinErrors(result));
        }
    }
}