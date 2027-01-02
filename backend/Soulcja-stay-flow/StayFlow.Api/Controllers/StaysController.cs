using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Stays.Commands;
using StayFlow.Services.Features.Stays.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api")]
[Authorize(Policy = Permissions.StaysManage)]
public class StaysController : ControllerBase
{
    private readonly CreateStayHandler _createStay;
    private readonly CheckInStayHandler _checkInStay;
    private readonly CheckOutStayHandler _checkOutStay;
    private readonly CancelStayHandler _cancelStay;
    private readonly GetStaysHandler _getStays;
    private readonly UpdateStayHandler _updateStay;
    private readonly MarkStayAsPaidHandler _markStayAsPaid;
    private readonly GetStayDetailsHandler _getStayDetails;

    public StaysController(CreateStayHandler createStay, CheckInStayHandler checkInStay, CheckOutStayHandler checkOutStay, CancelStayHandler cancelStay, GetStaysHandler getStays, UpdateStayHandler updateStay, MarkStayAsPaidHandler markStayAsPaid, GetStayDetailsHandler getStayDetails)
    {
        _createStay = createStay;
        _checkInStay = checkInStay;
        _checkOutStay = checkOutStay;
        _cancelStay = cancelStay;
        _getStays = getStays;
        _updateStay = updateStay;
        _markStayAsPaid = markStayAsPaid;
        _getStayDetails = getStayDetails;
    }

    [HttpGet("hotels/{hotelId}/stays")]
    public async Task<IActionResult> GetAll(
    long hotelId,
    [FromQuery] string? status,
    [FromQuery] DateOnly? from,
    [FromQuery] DateOnly? to)
    {
        var stays = await _getStays.HandleAsync(hotelId, status, from, to);
        return Ok(stays);
    }
    [HttpGet("stays/{id}")]
    public async Task<IActionResult> GetById(long id)
    {
        var stay = await _getStayDetails.HandleAsync(id);
        return Ok(stay);
    }

    [HttpPost("stays")]
    public async Task<IActionResult> Create(CreateStayRequest request)
    {
        var stay = await _createStay.HandleAsync(request);
        return StatusCode(StatusCodes.Status201Created, stay);
    }

    [HttpPut("stays/{id}")]
    public async Task<IActionResult> Update(long id, UpdateStayRequest request)
    {
        await _updateStay.HandleAsync(id, request);
        return NoContent();
    }

    [HttpPost("stays/{id}/check-in")]
    public async Task<IActionResult> CheckIn(long id)
    {
        await _checkInStay.HandleAsync(id);
        return NoContent();
    }

    [HttpPost("stays/{id}/check-out")]
    public async Task<IActionResult> CheckOut(long id)
    {
        await _checkOutStay.HandleAsync(id);
        return NoContent();
    }

    [HttpPost("stays/{id}/cancel")]
    public async Task<IActionResult> Cancel(long id)
    {
        await _cancelStay.HandleAsync(id);
        return NoContent();
    }
    [HttpPost("stays/{id}/mark-paid")]
    public async Task<IActionResult> MarkAsPaid(long id)
    {
        await _markStayAsPaid.HandleAsync(id);
        return NoContent();
    }

}