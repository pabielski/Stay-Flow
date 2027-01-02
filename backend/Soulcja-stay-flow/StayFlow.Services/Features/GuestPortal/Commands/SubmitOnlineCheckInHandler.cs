using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content;
using StayFlow.Services.Features.Guests.Commands;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Features.GuestPortal.Commands;

public class SubmitOnlineCheckInHandler
{
    private readonly StayFlowDbContext _db;

    public SubmitOnlineCheckInHandler(StayFlowDbContext db)
    {
        _db = db;
    }

    public async Task HandleAsync(string token, SubmitOnlineCheckInRequest request)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
            .Include(s => s.StayGuests)
                .ThenInclude(sg => sg.Guest)
            .FirstOrDefaultAsync(s => s.CheckInToken == token);

        if (stay == null)
        {
            throw new NotFoundException("Nie znaleziono pobytu.");
        }

        if (!request.AcceptTerms)
        {
            throw new ValidationException("Zaakceptuj regulamin, aby dokończyć odprawę.");
        }

        var today = DateOnly.FromDateTime(DateTime.Now);
        StayRules.EnsureCanCheckIn(stay, today);

        var terms = await _db.ContentPages
            .FirstOrDefaultAsync(p =>
                p.HotelId == stay.Room.HotelId
                && p.PageType == ContentPageTypes.Terms
                && p.IsPublished);

        if (terms == null)
        {
            throw new ConflictException("Odprawa online jest chwilowo niedostępna. Zgłoś się do recepcji.");
        }

        if (terms.Id != request.TermsPageId)
        {
            throw new ConflictException(
                "Regulamin został zaktualizowany. Zapoznaj się z nową wersją i wyślij formularz ponownie.");
        }
        bool isPaidNow = false;
        if (stay.PaymentStatus == PaymentStatuses.Unpaid)
        {
            if (request.PaymentMethod == null)
            {
                throw new ValidationException("Wybierz metodę płatności.");
            }

            if (!PaymentMethods.IsValid(request.PaymentMethod))
            {
                throw new ValidationException("Nieprawidłowa metoda płatności.");
            }

            // Simulated payment: BLIK marks the stay as paid. A real gateway would be called here.
            isPaidNow = request.PaymentMethod == PaymentMethods.Blik;
        }
        var guest = stay.StayGuests.First(sg => sg.IsPrimary).Guest;
        GuestCommandHelper.ApplyTo(guest, request);
      

        stay.Status = StayStatuses.CheckedIn;
        stay.RoomAccessCode = RoomAccessCodeGenerator.Generate();
        if (isPaidNow)
        {
            stay.PaymentStatus = PaymentStatuses.Paid;
        }
        string? guestNotes = null;
        if (!string.IsNullOrWhiteSpace(request.GuestNotes))
        {
            guestNotes = request.GuestNotes.Trim();
        }

        stay.OnlineCheckIn = new OnlineCheckIn
        {
            Method = "online",
            TermsPageId = terms.Id,
            EstimatedArrivalTime = request.EstimatedArrivalTime,
            GuestNotes = guestNotes,
            CompletedAt = DateTime.UtcNow,
        };

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_online_check_ins_stay"
        })
        {
            throw new ConflictException("Odprawa dla tego pobytu została już wykonana.");
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.UniqueViolation,
            ConstraintName: "uq_guests_hotel_email"
        })
        {
            throw new ConflictException("Nie można użyć tego adresu e-mail. Podaj inny adres albo zgłoś się do recepcji.");
        }
    }
}