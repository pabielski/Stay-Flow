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
        var room = await StayCommandHelper.GetBookableRoomAsync(_db, _currentUser, request.RoomId);

        var guest = await StayCommandHelper.GetHotelGuestAsync(_db, guestId: request.GuestId, hotelId: room.HotelId);

        var today = DateOnly.FromDateTime(DateTime.Now);
        StayRules.EnsureValidDatesForNewStay(request.CheckInDate, request.CheckOutDate, today);

        await StayCommandHelper.EnsureRoomIsFreeAsync(
       _db,
       roomId: room.Id,
       checkInDate: request.CheckInDate,
       checkOutDate: request.CheckOutDate,
       excludeStayId: null);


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

        await StayCommandHelper.SaveAsync(_db);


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