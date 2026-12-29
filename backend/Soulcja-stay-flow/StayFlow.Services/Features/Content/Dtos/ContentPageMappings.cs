using StayFlow.Data.Entities;

namespace StayFlow.Services.Features.Content.Dtos;

public static class ContentPageMappings
{
    public static ContentPageVersionDto ToVersionDto(this ContentPage page)
    {
        return new ContentPageVersionDto
        {
            Id = page.Id,
            HotelId = page.HotelId,
            PageType = page.PageType,
            Version = page.Version,
            Title = page.Title,
            Content = page.Content,
            IsPublished = page.IsPublished,
            PublishedAt = page.PublishedAt,
            CreatedAt = page.CreatedAt,
            UpdatedAt = page.UpdatedAt,
        };
    }
}