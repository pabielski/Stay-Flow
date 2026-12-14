using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Users;

namespace StayFlow.Services.Tests.Users;

public class UserRulesTests
{
    private const long CurrentUserId = 1;
    private const long OtherUserId = 2;


    [Fact]
    public void EnsureCanChangeActiveStatus_OtherUser_DoesNotThrow()
    {
        UserRules.EnsureCanChangeActiveStatus(OtherUserId, CurrentUserId);
    }

    [Fact]
    public void EnsureCanChangeActiveStatus_Self_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            UserRules.EnsureCanChangeActiveStatus(CurrentUserId, CurrentUserId));
    }


    [Fact]
    public void EnsureCanChangeRoles_OtherUser_DifferentRoles_DoesNotThrow()
    {
        UserRules.EnsureCanChangeRoles(OtherUserId, CurrentUserId, ["MANAGER"], ["RECEPCJA"]);
    }

    [Fact]
    public void EnsureCanChangeRoles_Self_SameRolesDifferentOrder_DoesNotThrow()
    {
        UserRules.EnsureCanChangeRoles(
            CurrentUserId, CurrentUserId, ["ADMINISTRATOR", "MANAGER"], ["MANAGER", "ADMINISTRATOR"]);
    }

    [Fact]
    public void EnsureCanChangeRoles_Self_RoleRemoved_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            UserRules.EnsureCanChangeRoles(CurrentUserId, CurrentUserId, ["ADMINISTRATOR", "MANAGER"], ["MANAGER"]));
    }

    [Fact]
    public void EnsureCanChangeRoles_Self_RoleAdded_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            UserRules.EnsureCanChangeRoles(CurrentUserId, CurrentUserId, ["MANAGER"], ["MANAGER", "RECEPCJA"]));
    }
}