using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Content.Commands;

public class PublishContentPageHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public PublishContentPageHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
  
        var page = await _db.ContentPages.FirstOrDefaultAsync(p => p.Id == id);
        if (page == null)
        {
            throw new NotFoundException("Wersja strony nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(page.HotelId))
        {
            throw new NotFoundException("Wersja strony nie istnieje.");
        }

        ContentPageRules.EnsureCanPublish(page);

        var currentPublished = await _db.ContentPages
            .FirstOrDefaultAsync(p => p.HotelId == page.HotelId
                && p.Slug == page.Slug
                && p.IsPublished);

        await using var transaction = await _db.Database.BeginTransactionAsync();

        if (currentPublished != null)
        {
            currentPublished.IsPublished = false;
            await _db.SaveChangesAsync();
        }

        page.IsPublished = true;
        page.PublishedAt = DateTime.UtcNow;

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_content_pages_one_published"
        })
        {
            throw new ConflictException("Ktoś właśnie opublikował inną wersję tej strony. Odśwież stronę.");
        }

        await transaction.CommitAsync();
    }
}