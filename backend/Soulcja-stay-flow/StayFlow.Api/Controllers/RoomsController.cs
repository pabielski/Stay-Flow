using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Rooms.Commands;
using StayFlow.Services.Features.Rooms.Queries;

namespace StayFlow.Api.Controllers
{
    [ApiController]
    [Route("api/rooms")]
    public class RoomsController : ControllerBase
    {
        private readonly GetRoomsHandler _getRooms;
        private readonly CreateRoomHandler _createRoom;
        private readonly UpdateRoomHandler _updateRoom;
        private readonly DeactivateRoomHandler _deactivateRoom;
        
        public RoomsController (GetRoomsHandler getRooms, CreateRoomHandler createRoom, UpdateRoomHandler updateRoom, DeactivateRoomHandler deactivateRoom)
        {
            _getRooms = getRooms;
            _createRoom = createRoom;
            _updateRoom = updateRoom;
            _deactivateRoom = deactivateRoom;
        }

        //get all
        [HttpGet("/api/hotels/{hotelId}/rooms")]
        [Authorize(Policy = Permissions.HotelsView)]
        public async Task<IActionResult> GetRooms(long hotelId, [FromQuery] long? roomTypeId)
        {
            var rooms = await _getRooms.HandleAsync(hotelId, roomTypeId);
            return Ok(rooms);
        }

        //create 
        [HttpPost]
        [Authorize(Policy = Permissions.RoomsManage)]
        public async Task<IActionResult> Create(CreateRoomRequest request)
        {
            var room = await _createRoom.HandleAsync(request);
            return StatusCode(StatusCodes.Status201Created, room);
        }
        //update
        [HttpPut("{id}")]
        [Authorize(Policy = Permissions.RoomsManage)]
        public async Task<IActionResult> Update(long id, UpdateRoomRequest request)
        {
            await _updateRoom.HandleAsync(id, request);
            return NoContent();
        }
        //delete 
        [HttpDelete("{id}")]
        [Authorize(Policy = Permissions.RoomsManage)]
        public async Task<IActionResult> Delete(long id)
        {
            await _deactivateRoom.HandleAsync(id);
            return NoContent();
        }
    }

}
