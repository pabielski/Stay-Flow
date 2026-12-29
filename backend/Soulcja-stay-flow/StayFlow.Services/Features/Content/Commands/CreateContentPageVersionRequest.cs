using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Content.Commands;

public class CreateContentPageVersionRequest
{
    [Required(ErrorMessage = "Tytuł jest wymagany.")]
    [MaxLength(200, ErrorMessage = "Tytuł może mieć najwyżej 200 znaków.")]
    public string Title { get; set; } = null!;

    [Required(ErrorMessage = "Treść jest wymagana.")]
    [MaxLength(20000, ErrorMessage = "Treść może mieć najwyżej 20 000 znaków.")]
    public string Content { get; set; } = null!;
}