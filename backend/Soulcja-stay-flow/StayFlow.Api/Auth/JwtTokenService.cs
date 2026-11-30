using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using StayFlow.Data.Identity;
using StayFlow.Services.Features.Auth;
using StayFlow.Services.Features.Auth.Dtos;
using System.Security.Claims;
using System.Text;

namespace StayFlow.Api.Auth;

public class JwtTokenService: ITokenService
{
    private readonly IConfiguration _configuration;

    public JwtTokenService(IConfiguration configuration)
    {
        _configuration = configuration;
    }


    public (string Token, DateTime ExpiresAt) CreateToken(ApplicationUser user, IList<string> roles, IList<string> permissions)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var expiresAt = DateTime.UtcNow.AddHours(_configuration.GetValue("Jwt:ExpiresInHours", 8));

        var claims = new List<Claim>
        {
            new("sub", user.Id.ToString()),
            new("email", user.Email!),
            new("name", $"{user.FirstName} {user.LastName}")
        };

        if (user.HotelId is not null)
        {
            claims.Add(new Claim("hotel_id", user.HotelId.Value.ToString()));
        }

        foreach (var role in roles)
        {
            claims.Add(new Claim("role", role));
        }
        foreach (var permission in permissions)
        {
            claims.Add(new Claim("permission", permission));
        }
        var descriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = expiresAt,
            Issuer = _configuration["Jwt:Issuer"],
            Audience = _configuration["Jwt:Audience"],
            SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
        };

        var token = new JsonWebTokenHandler().CreateToken(descriptor);

        return (token, expiresAt);
    }
}