namespace StayFlow.Services.Features.Guests.Commands;

public class CreateGuestRequest : GuestRequestBase
{
    public long HotelId { get; set; }
}