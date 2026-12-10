using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Guests.Commands;

public abstract class GuestRequestBase
{
    [Required(ErrorMessage = "Imię jest wymagane.")]
    [MaxLength(100, ErrorMessage = "Imię może mieć maksymalnie 100 znaków.")]
    public string FirstName { get; set; } = null!;

    [Required(ErrorMessage = "Nazwisko jest wymagane.")]
    [MaxLength(100, ErrorMessage = "Nazwisko może mieć maksymalnie 100 znaków.")]
    public string LastName { get; set; } = null!;

    [EmailAddress(ErrorMessage = "Nieprawidłowy adres e-mail.")]
    [MaxLength(254, ErrorMessage = "Adres e-mail może mieć maksymalnie 254 znaki.")]
    public string? Email { get; set; }

    [MaxLength(30, ErrorMessage = "Telefon może mieć maksymalnie 30 znaków.")]
    public string? Phone { get; set; }
}