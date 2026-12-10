using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Guests.Commands;
using StayFlow.Services.Features.Guests.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api")]
[Authorize(Policy = Permissions.GuestsManage)]
public class GuestsController : ControllerBase
{
    private readonly GetGuestsHandler _getGuests;
    private readonly CreateGuestHandler _createGuest;
    private readonly UpdateGuestHandler _updateGuest;

    public GuestsController(
        GetGuestsHandler getGuests,
        CreateGuestHandler createGuest,
        UpdateGuestHandler updateGuest)
    {
        _getGuests = getGuests;
        _createGuest = createGuest;
        _updateGuest = updateGuest;
    }

    [HttpGet("hotels/{hotelId}/guests")]
    public async Task<IActionResult> GetAll(long hotelId, [FromQuery] string? search)
    {
        var guests = await _getGuests.HandleAsync(hotelId, search);
        return Ok(guests);
    }

    [HttpPost("guests")]
    public async Task<IActionResult> Create(CreateGuestRequest request)
    {
        var guest = await _createGuest.HandleAsync(request);
        return StatusCode(201, guest);
    }

    [HttpPut("guests/{id}")]
    public async Task<IActionResult> Update(long id, UpdateGuestRequest request)
    {
        await _updateGuest.HandleAsync(id, request);
        return NoContent();
    }
}