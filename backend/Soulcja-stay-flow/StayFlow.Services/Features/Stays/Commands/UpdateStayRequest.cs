using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Stays.Commands;

public class UpdateStayRequest
{
    public long RoomId { get; set; }

    public long GuestId { get; set; }

    public DateOnly CheckInDate { get; set; }

    public DateOnly CheckOutDate { get; set; }

    [MaxLength(1000, ErrorMessage = "Uwagi mogą mieć maksymalnie 1000 znaków.")]
    public string? Notes { get; set; }
}