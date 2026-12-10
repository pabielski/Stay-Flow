using System.Security.Cryptography;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Stays.Dtos;

namespace StayFlow.Services.Features.Stays.Commands;

public class CreateStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CreateStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<StayDto> HandleAsync(CreateStayRequest request)
    {
        var room = await _db.Rooms
            .Include(r => r.RoomType)
            .Include(r => r.Hotel)
            .FirstOrDefaultAsync(r => r.Id == request.RoomId);

        if (room == null)
        {
            throw new ValidationException("Wybrany pokój nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(room.HotelId))
        {
            throw new ValidationException("Wybrany pokój nie istnieje.");
        }

        if (!room.IsActive || !room.Hotel.IsActive)
        {
            throw new ValidationException("Wybrany pokój jest nieaktywny.");
        }

        if (room.TechnicalStatus == "out_of_order")
        {
            throw new ValidationException("Pokój jest wyłączony z użytku i nie można go zarezerwować.");
        }

        var guest = await _db.Guests
            .FirstOrDefaultAsync(g => g.Id == request.GuestId && g.HotelId == room.HotelId);

        if (guest == null)
        {
            throw new ValidationException("Wybrany gość nie istnieje w tym hotelu.");
        }

        var today = DateOnly.FromDateTime(DateTime.Now);
        StayRules.EnsureValidDatesForNewStay(request.CheckInDate, request.CheckOutDate, today);

        bool roomIsTaken = await _db.Stays.AnyAsync(s =>
            s.RoomId == room.Id
            && s.Status != StayStatuses.Cancelled
            && s.CheckInDate < request.CheckOutDate
            && request.CheckInDate < s.CheckOutDate);

        if (roomIsTaken)
        {
            throw new ConflictException("Pokój jest już zarezerwowany w wybranym terminie.");
        }

        var stay = new Stay
        {
            Room = room,
            CheckInDate = request.CheckInDate,
            CheckOutDate = request.CheckOutDate,
            PricePerNight = room.RoomType.PricePerNight,
            TotalPrice = StayPriceCalculator.CalculateTotal(
                request.CheckInDate,
                request.CheckOutDate,
                room.RoomType.PricePerNight),
            Status = StayStatuses.Expected,
            PaymentStatus = PaymentStatuses.Unpaid,
            CheckInToken = GenerateCheckInToken(),
            Notes = NormalizeOptional(request.Notes),
        };

        stay.StayGuests.Add(new StayGuest
        {
            Guest = guest,
            IsPrimary = true,
        });

        _db.Stays.Add(stay);

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.ExclusionViolation,
            ConstraintName: "ex_stays_room_no_overlap"
        })
        {
            throw new ConflictException("Pokój jest już zarezerwowany w wybranym terminie.");
        }

        return stay.ToDto();
    }

    private static string GenerateCheckInToken()
    {
        byte[] bytes = RandomNumberGenerator.GetBytes(32);
        return Convert.ToHexString(bytes).ToLowerInvariant();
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