namespace StayFlow.Services.Features.Content.Dtos;

public class ContentPageSummaryDto
{
    public string PageType { get; set; } = string.Empty;

    public ContentPageVersionDto? Published { get; set; }

    public ContentPageVersionDto? Draft { get; set; }
}