namespace StayFlow.Services.Features.Rooms.Commands;

public class CreateRoomRequest : RoomRequestBase
{
    public long HotelId { get; set; }
}