using Microsoft.AspNetCore.Identity;
using StayFlow.Data.Identity;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Users.Commands;

public class ActivateUserHandler
{
    private readonly UserManager<ApplicationUser> _userManager;

    public ActivateUserHandler(UserManager<ApplicationUser> userManager)
    {
        _userManager = userManager;
    }

    public async Task HandleAsync(long id)
    {
        var user = await UserCommandHelper.GetUserAsync(_userManager, id);

        user.IsActive = true;
        // updated_at is set by the database trigger, not here.

        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded)
        {
            throw new ValidationException(UserCommandHelper.JoinErrors(result));
        }
    }
}