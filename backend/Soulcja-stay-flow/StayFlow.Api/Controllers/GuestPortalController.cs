using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Features.GuestPortal.Commands;
using StayFlow.Services.Features.GuestPortal.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api/portal/{token}")]
[AllowAnonymous]
public class GuestPortalController : ControllerBase
{
    private readonly GetGuestPortalHandler _getGuestPortal;
    private readonly SubmitOnlineCheckInHandler _submitOnlineCheckIn;

    public GuestPortalController(
        GetGuestPortalHandler getGuestPortal,
        SubmitOnlineCheckInHandler submitOnlineCheckIn)
    {
        _getGuestPortal = getGuestPortal;
        _submitOnlineCheckIn = submitOnlineCheckIn;
    }

    [HttpGet]
    public async Task<IActionResult> Get(string token)
    {
        var portal = await _getGuestPortal.HandleAsync(token);
        return Ok(portal);
    }

    [HttpPost("check-in")]
    public async Task<IActionResult> SubmitCheckIn(string token, SubmitOnlineCheckInRequest request)
    {
        await _submitOnlineCheckIn.HandleAsync(token, request);
        return NoContent();
    }
}