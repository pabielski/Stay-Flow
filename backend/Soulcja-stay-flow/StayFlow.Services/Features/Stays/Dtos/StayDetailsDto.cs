namespace StayFlow.Services.Features.Stays.Dtos;

public class StayDetailsDto : StayDto
{
    public long HotelId { get; set; }
    public string CheckInToken { get; set; } = null!;
    public string? RoomAccessCode { get; set; }
    public OnlineCheckInDto? OnlineCheckIn { get; set; }
}