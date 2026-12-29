using StayFlow.Data.Entities;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

public static class ChecklistTemplateMappings
{
    public static ChecklistTemplateDto ToDto(this ChecklistTemplate template)
    {
        return new ChecklistTemplateDto
        {
            Id = template.Id,
            HotelId = template.HotelId,
            Name = template.Name,
            TaskType = template.TaskType,
            IsActive = template.IsActive,
            Items = template.ChecklistTemplateItems
                .OrderBy(item => item.Position)
                .Select(item => new ChecklistTemplateItemDto
                {
                    Id = item.Id,
                    Position = item.Position,
                    Description = item.Description,
                    IsRequired = item.IsRequired,
                })
                .ToList(),
        };
    }
}