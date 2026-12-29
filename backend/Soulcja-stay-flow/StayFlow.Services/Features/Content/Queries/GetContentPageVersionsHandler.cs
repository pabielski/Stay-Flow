using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content.Dtos;

namespace StayFlow.Services.Features.Content.Queries;

public class GetContentPageVersionsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetContentPageVersionsHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<ContentPageVersionDto>> HandleAsync(long hotelId, string pageType)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        if (!ContentPageTypes.IsValid(pageType))
        {
            throw new ValidationException("Nieznany typ strony.");
        }

        var versions = await _db.ContentPages
            .Where(p => p.HotelId == hotelId && p.PageType == pageType)
            .OrderByDescending(p => p.Version)
            .ToListAsync();

        return versions.Select(p => p.ToVersionDto()).ToList();
    }
}