using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Hotels.Commands;
using StayFlow.Services.Features.RoomTypes.Commands;
using StayFlow.Services.Features.RoomTypes.Queries;
using System.ComponentModel.DataAnnotations;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api/room-types")]
public class RoomTypesController : ControllerBase
{
    private readonly GetRoomTypesHandler _getRoomTypes;
    private readonly CreateRoomTypeHandler _createRoomType;
    private readonly UpdateRoomTypeHandler _updateRoomType;
    private readonly DeactivateRoomTypeHandler _deactivateRoomType;

    public RoomTypesController(GetRoomTypesHandler getRoomTypes, CreateRoomTypeHandler createRoomType, UpdateRoomTypeHandler updateRoomType, DeactivateRoomTypeHandler deactivateRoomType)
    {
        _getRoomTypes = getRoomTypes;
        _createRoomType = createRoomType;
        _updateRoomType = updateRoomType;
        _deactivateRoomType = deactivateRoomType;
    }

    //get all
    [HttpGet("/api/hotels/{hotelId}/room-types")]
    [Authorize(Policy = Permissions.HotelsView)]
    public async Task<IActionResult> GetRoomTypes(long hotelId)
    {
        var roomTypes = await _getRoomTypes.HandleAsync(hotelId);
        return Ok(roomTypes);
    }
    //create
    [HttpPost]
    [Authorize(Policy = Permissions.RoomTypesManage)]
    public async Task<IActionResult> Create(CreateRoomTypeRequest request)
    {
        var roomType = await _createRoomType.HandleAsync(request);

        return StatusCode(StatusCodes.Status201Created, roomType);
    }

    //update
    [HttpPut("{id}")]
    [Authorize(Policy = Permissions.RoomTypesManage)]
    public async Task<IActionResult> Update(long id, UpdateRoomTypeRequest request)
    {
        await _updateRoomType.HandleAsync(id, request);
        return NoContent();

    }
    //delete
    [HttpDelete("{id}")]
    [Authorize(Policy = Permissions.RoomTypesManage)]
    public async Task<IActionResult> Delete(long id)
    {
        await _deactivateRoomType.HandleAsync(id);

        return NoContent();
    }
}

