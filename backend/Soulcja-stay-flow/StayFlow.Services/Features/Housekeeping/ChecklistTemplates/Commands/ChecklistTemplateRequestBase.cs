using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public abstract class ChecklistTemplateRequestBase
{
    [Required(ErrorMessage = "Nazwa jest wymagana.")]
    [MaxLength(200, ErrorMessage = "Nazwa może mieć najwyżej 200 znaków.")]
    public string Name { get; set; } = null!;

    [Required(ErrorMessage = "Typ zadania jest wymagany.")]
    public string TaskType { get; set; } = null!;

    [MinLength(1, ErrorMessage = "Szablon musi mieć co najmniej jeden punkt.")]
    public List<ChecklistTemplateItemRequest> Items { get; set; } = [];
}