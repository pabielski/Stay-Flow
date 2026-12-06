using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.RoomTypes.Commands;

public abstract class RoomTypeRequestBase
{
    [Required(ErrorMessage = "Nazwa jest wymagana.")]
    [MaxLength(200)]
    public string Name { get; set; } = null!;

    public string? Description { get; set; }

    [Range(1, 20, ErrorMessage = "Liczba osób musi być od 1 do 20.")]
    public short MaxOccupancy { get; set; }

    [Range(0.01, 9999.99, ErrorMessage = "Metraż musi być większy od zera.")]
    public decimal SizeM2 { get; set; }

    [Range(0, 100000, ErrorMessage = "Cena za noc musi być od 0 do 100 000 zł.")]
    public decimal PricePerNight { get; set; }
}