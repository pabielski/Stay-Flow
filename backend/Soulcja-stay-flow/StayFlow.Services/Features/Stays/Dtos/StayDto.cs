using StayFlow.Services.Features.Guests.Dtos;

namespace StayFlow.Services.Features.Stays.Dtos;

public class StayDto
{
    public long Id { get; set; }
    public long RoomId { get; set; }
    public string RoomNumber { get; set; } = null!;
    public GuestDto PrimaryGuest { get; set; } = null!; 
    public DateOnly CheckInDate { get; set; }
    public DateOnly CheckOutDate { get; set; }
    public decimal PricePerNight { get; set; }
    public decimal TotalPrice { get; set; }
    public string Status { get; set; } = null!;
    public string PaymentStatus { get; set; } = null!;
    public string? Notes { get; set; }
}