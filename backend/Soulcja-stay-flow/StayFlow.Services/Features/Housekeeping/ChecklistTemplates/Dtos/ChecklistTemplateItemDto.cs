namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

public class ChecklistTemplateItemDto
{
    public long Id { get; set; }
    public short Position { get; set; }
    public string Description { get; set; } = string.Empty;
    public bool IsRequired { get; set; }
}