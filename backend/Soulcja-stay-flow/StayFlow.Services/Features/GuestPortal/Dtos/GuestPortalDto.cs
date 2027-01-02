
using StayFlow.Services.Features.Guests.Dtos;

namespace StayFlow.Services.Features.GuestPortal.Dtos;

public class GuestPortalDto
{
    // Hotel
    public string HotelName { get; set; } = null!;
    public string HotelCity { get; set; } = null!;
    public string HotelAddress { get; set; } = null!;
    public string? HotelPhone { get; set; }
    public TimeOnly HotelCheckInTime { get; set; }

    // Stay
    public DateOnly CheckInDate { get; set; }
    public DateOnly CheckOutDate { get; set; }
    public string Status { get; set; } = null!;
    public GuestDto PrimaryGuest { get; set; } = null!;

    // Online check-in form
    public bool CanCheckInOnline { get; set; }
    public string? CheckInBlockReason { get; set; }
    public GuestPortalDocumentDto? Terms { get; set; }
    public GuestPortalDocumentDto? PrivacyPolicy { get; set; }
    public decimal TotalPrice { get; set; }

    // "Your room" screen
    public RoomAccessStatus AccessStatus { get; set; } = null!;
    public string? RoomNumber { get; set; }
    public string? RoomAccessCode { get; set; }
}