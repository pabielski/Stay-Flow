namespace StayFlow.Services.Features.Guests.Dtos;

public class GuestDto
{
    public long Id { get; set; }
    public long HotelId { get; set; }
    public string FirstName { get; set; } = null!;
    public string LastName { get; set; } = null!;
    public string? Email { get; set; }
    public string? Phone { get; set; }
}