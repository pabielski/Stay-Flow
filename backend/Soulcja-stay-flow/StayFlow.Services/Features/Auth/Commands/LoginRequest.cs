using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Auth.Commands;

public class LoginRequest
{
    [Required(ErrorMessage = "E-mail jest wymagany.")]
    [EmailAddress(ErrorMessage = "Niepoprawny adres e-mail.")]
    public string Email { get; set; } = null!;

    [Required(ErrorMessage = "Hasło jest wymagane.")]
    public string Password { get; set; } = null!;
}