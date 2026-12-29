namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class CreateChecklistTemplateRequest : ChecklistTemplateRequestBase
{
    public long HotelId { get; set; }
}