namespace StayFlow.Services.Features.Rooms.Dtos;

public class RoomDto
{
    public long Id { get; set; }
    public long HotelId { get; set; }
    public long RoomTypeId { get; set; }
    public string RoomTypeName { get; set; } = null!;
    public string Number { get; set; } = null!;
    public short Floor { get; set; }
    public string CleaningStatus { get; set; } = null!;
    public string TechnicalStatus { get; set; } = null!;
    public string? Notes { get; set; }
    public bool IsActive { get; set; }
}