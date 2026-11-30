using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Users.Commands;

public class CreateUserRequest : UserRequestBase
{
    [Required(ErrorMessage = "Hasło jest wymagane.")]
    [MinLength(8, ErrorMessage = "Hasło musi mieć co najmniej 8 znaków.")]
    public string Password { get; set; } = null!;
}