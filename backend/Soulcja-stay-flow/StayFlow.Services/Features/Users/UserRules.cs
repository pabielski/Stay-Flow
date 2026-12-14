using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Users;

public static class UserRules
{
    public static void EnsureCanChangeActiveStatus(long targetUserId, long currentUserId)
    {
        if (targetUserId == currentUserId)
        {
            throw new ConflictException("Nie możesz dezaktywować własnego konta.");
        }
    }

    public static void EnsureCanChangeRoles(
        long targetUserId,
        long currentUserId,
        IEnumerable<string> currentRoles,
        IEnumerable<string> newRoles)
    {
        if (targetUserId == currentUserId)
        {
            //ingore orderr - [A, B] and [B, A] are the same roles.
            var currentRoleSet = new HashSet<string>(currentRoles);
            if (!currentRoleSet.SetEquals(newRoles))
            {
                throw new ConflictException("Nie możesz zmienić ról własnego konta.");
            }
        }
    }
}