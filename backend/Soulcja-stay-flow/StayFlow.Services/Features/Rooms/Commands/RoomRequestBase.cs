using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Rooms.Commands;

public abstract class RoomRequestBase
{
    public long RoomTypeId { get; set; }

    [Required(ErrorMessage = "Numer pokoju jest wymagany.")]
    [MaxLength(10)]
    public string Number { get; set; } = null!;

    [Range(-5, 200, ErrorMessage = "Piętro musi być od -5 do 200.")]
    public short Floor { get; set; }

    public string? Notes { get; set; }
}