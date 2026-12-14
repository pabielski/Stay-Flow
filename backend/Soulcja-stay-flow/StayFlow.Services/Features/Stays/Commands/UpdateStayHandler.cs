using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping;
using StayFlow.Services.Features.Rooms;

namespace StayFlow.Services.Features.Stays.Commands;

public class UpdateStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public UpdateStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, UpdateStayRequest request)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
            .Include(s => s.StayGuests)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (stay == null)
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(stay.Room.HotelId))
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        StayGuest primaryStayGuest = stay.StayGuests.First(sg => sg.IsPrimary);
        var today = DateOnly.FromDateTime(DateTime.Now);

        StayRules.EnsureCanUpdate(
            stay,
            currentGuestId: primaryStayGuest.GuestId,
            newRoomId: request.RoomId,
            newGuestId: request.GuestId,
            newCheckInDate: request.CheckInDate,
            newCheckOutDate: request.CheckOutDate,
            today: today);

        bool roomChanged = request.RoomId != stay.RoomId;
        bool guestChanged = request.GuestId != primaryStayGuest.GuestId;
        bool datesChanged = request.CheckInDate != stay.CheckInDate
            || request.CheckOutDate != stay.CheckOutDate;

        Room? newRoom = null;
        if (roomChanged)
        {
            newRoom = await StayCommandHelper.GetBookableRoomAsync(_db, _currentUser, request.RoomId);

            if (newRoom.HotelId != stay.Room.HotelId)
            {
                throw new ValidationException("Pokój musi należeć do tego samego hotelu.");
            }
        }

        Guest? newGuest = null;
        if (guestChanged)
        {
            newGuest = await StayCommandHelper.GetHotelGuestAsync(_db, guestId: request.GuestId, hotelId: stay.Room.HotelId);
        }

        if (roomChanged || datesChanged)
        {
            long targetRoomId = newRoom != null ? newRoom.Id : stay.RoomId;

            await StayCommandHelper.EnsureRoomIsFreeAsync(
                _db,
                roomId: targetRoomId,
                checkInDate: request.CheckInDate,
                checkOutDate: request.CheckOutDate,
                excludeStayId: stay.Id);
        }

        if (newRoom != null)
        {
            if (stay.Status == StayStatuses.CheckedIn)
            {
                stay.Room.CleaningStatus = RoomCleaningStatuses.Dirty;
                await HousekeepingTaskFactory.AddDepartureTaskAsync(_db, stay, today);
            }

            stay.Room = newRoom;
            stay.PricePerNight = newRoom.RoomType.PricePerNight;
        }

        if (guestChanged)
        {
            primaryStayGuest.GuestId = request.GuestId;
        }

        if (roomChanged || datesChanged)
        {
            stay.CheckInDate = request.CheckInDate;
            stay.CheckOutDate = request.CheckOutDate;
            stay.TotalPrice = StayPriceCalculator.CalculateTotal(
                stay.CheckInDate,
                stay.CheckOutDate,
                stay.PricePerNight);
        }

        stay.Notes = NormalizeOptional(request.Notes);

        await StayCommandHelper.SaveAsync(_db);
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