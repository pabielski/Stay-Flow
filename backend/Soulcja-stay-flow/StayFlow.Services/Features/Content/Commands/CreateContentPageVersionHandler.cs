using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content.Dtos;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace StayFlow.Services.Features.Content.Commands;

public class CreateContentPageVersionHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CreateContentPageVersionHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<ContentPageVersionDto> HandleAsync(
        long hotelId,
        string pageType,
        CreateContentPageVersionRequest request)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        bool hotelExists = await _db.Hotels.AnyAsync(h => h.Id == hotelId && h.IsActive);
        if (!hotelExists)
        {
            throw new ValidationException("Wskazany hotel nie istnieje albo jest nieaktywny.");
        }

        if (!ContentPageTypes.IsValid(pageType))
        {
            throw new ValidationException("Nieznany typ strony.");
        }
        //latest version, only to know the next number
        var latest = await _db.ContentPages
            .Where(p => p.HotelId == hotelId && p.PageType == pageType)
            .OrderByDescending(p => p.Version)
            .FirstOrDefaultAsync();

        var page = new ContentPage
        {
            HotelId = hotelId,
            PageType = pageType,
            Slug = pageType,
            Version = ContentPageRules.GetNextVersion(latest),
            Title = request.Title.Trim(),
            Content = request.Content.Trim(),
            IsPublished = false,
            CreatedByUserId = _currentUser.UserId,
        };

        _db.ContentPages.Add(page);

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_content_pages_hotel_slug_version"
        })
        {
            throw new ConflictException("Ktoś właśnie zapisał nową wersję tej strony. Odśwież stronę i spróbuj ponownie.");
        }

        return page.ToVersionDto();
    }
}