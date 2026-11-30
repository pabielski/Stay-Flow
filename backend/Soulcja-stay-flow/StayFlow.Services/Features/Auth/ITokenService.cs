using StayFlow.Data.Identity;

namespace StayFlow.Services.Features.Auth;

public interface ITokenService
{
    (string Token, DateTime ExpiresAt) CreateToken(
        ApplicationUser user,
        IList<string> roles,
        IList<string> permissions);
}