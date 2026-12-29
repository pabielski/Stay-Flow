using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class ChecklistTemplateItemRequest
{
    [Required(ErrorMessage = "Treść punktu jest wymagana.")]
    [MaxLength(300, ErrorMessage = "Punkt może mieć najwyżej 300 znaków.")]
    public string Description { get; set; } = null!;

    public bool IsRequired { get; set; }
}