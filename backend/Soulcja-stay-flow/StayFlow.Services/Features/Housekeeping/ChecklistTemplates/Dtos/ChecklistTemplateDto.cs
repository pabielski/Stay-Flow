namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

public class ChecklistTemplateDto
{
    public long Id { get; set; }
    public long HotelId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string TaskType { get; set; } = string.Empty;
    public bool IsActive { get; set; }
    public List<ChecklistTemplateItemDto> Items { get; set; } = [];
}