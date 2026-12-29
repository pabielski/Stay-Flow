using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content.Dtos;

namespace StayFlow.Services.Features.Content.Queries;

public class GetContentPagesHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetContentPagesHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<ContentPageSummaryDto>> HandleAsync(long hotelId)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        var pages = await _db.ContentPages
            .Where(p => p.HotelId == hotelId)
            .ToListAsync();

        var result = new List<ContentPageSummaryDto>();

        foreach (var pageType in ContentPageTypes.All)
        {
            var versions = pages
                .Where(p => p.PageType == pageType)
                .OrderByDescending(p => p.Version)
                .ToList();

            var published = versions.FirstOrDefault(p => p.IsPublished);

            var latest = versions.FirstOrDefault();
            ContentPageVersionDto? draft = null;
            if (latest != null && !latest.IsPublished)
            {
                draft = latest.ToVersionDto();
            }

            result.Add(new ContentPageSummaryDto
            {
                PageType = pageType,
                Published = published?.ToVersionDto(),
                Draft = draft,
            });
        }

        return result;
    }
}