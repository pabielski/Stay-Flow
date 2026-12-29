namespace StayFlow.Services.Features.Content.Dtos;

public class ContentPageVersionDto
{
    public long Id { get; set; }
    public long HotelId { get; set; }
    public string PageType { get; set; } = string.Empty;
    public int Version { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool IsPublished { get; set; }
    public DateTime? PublishedAt { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}