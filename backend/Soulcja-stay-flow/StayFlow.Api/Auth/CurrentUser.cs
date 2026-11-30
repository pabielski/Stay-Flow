using System.Security.Claims;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Api.Auth;

public class CurrentUser : ICurrentUser
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public CurrentUser(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    // Zalogowana osoba z bieżącego zapytania.
    private ClaimsPrincipal User
    {
        get
        {
            var httpContext = _httpContextAccessor.HttpContext;

            if (httpContext is null)
            {
                return new ClaimsPrincipal();  
            }

            return httpContext.User;
        }
    }

    public long UserId
    {
        get
        {
            var value = User.FindFirst("sub")?.Value;

            if (value is null)
            {
                return 0;
            }

            return long.Parse(value);
        }
    }

    public long? HotelId
    {
        get
        {
            var value = User.FindFirst("hotel_id")?.Value;

            if (value is null)
            {
                return null;   
            }

            return long.Parse(value);
        }
    }

    public bool HasPermission(string permission)
    {
        return User.HasClaim("permission", permission);
    }

    public bool CanAccessHotel(long hotelId)
    {
        if (HasPermission(Permissions.HotelsAll))
        {
            return true;  
        }

        return HotelId == hotelId;   
    }
}