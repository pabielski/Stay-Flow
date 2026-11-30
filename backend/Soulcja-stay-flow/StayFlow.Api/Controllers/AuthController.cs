using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Api.Auth;
using StayFlow.Services.Features.Auth.Commands;

namespace StayFlow.Api.Controllers;


[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly LoginHandler _login;

    public AuthController(LoginHandler login)
    {
        _login = login;
    }
    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var response = await _login.HandleAsync(request);

        return Ok(response);
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        return Ok(new
        {
            userId = User.FindFirst("sub")?.Value,
            email = User.FindFirst("email")?.Value,
            hotelId = User.FindFirst("hotel_id")?.Value,
            roles = User.FindAll("role").Select(c => c.Value)
        });
    }
}