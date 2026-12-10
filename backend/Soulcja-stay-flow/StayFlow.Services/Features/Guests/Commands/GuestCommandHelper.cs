using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Guests.Commands;

internal static class GuestCommandHelper
{
    public static void ApplyTo(Guest guest, GuestRequestBase request)
    {
        guest.FirstName = request.FirstName.Trim();
        guest.LastName = request.LastName.Trim();

        string? email = NormalizeOptional(request.Email);
        if (email != null)
        {
            email = email.ToLowerInvariant();
        }
        guest.Email = email;

        guest.Phone = NormalizeOptional(request.Phone);
    }

    public static async Task EnsureUniqueEmailAsync(StayFlowDbContext db, long hotelId, string? email, long? excludeId)
    {
        if (email == null)
        {
            return;
        }

        var query = db.Guests.Where(g => g.HotelId == hotelId && g.Email == email);
        if (excludeId != null)
        {
            query = query.Where(g => g.Id != excludeId.Value);
        }

        bool exists = await query.AnyAsync();
        if (exists)
        {
            throw new ConflictException("Gość z tym adresem e-mail już istnieje w tym hotelu.");
        }
    }

    public static async Task SaveAsync(StayFlowDbContext db)
    {
        try
        {
            await db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_guests_hotel_email"
        })
        {
            throw new ConflictException("Gość z tym adresem e-mail już istnieje w tym hotelu.");
        }
    }

    private static string? NormalizeOptional(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }
        return value.Trim();
    }
}