using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping;
using StayFlow.Services.Features.Rooms;

namespace StayFlow.Services.Features.Stays.Commands;

public class CheckOutStayHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CheckOutStayHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (stay == null)
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(stay.Room.HotelId))
        {
            throw new NotFoundException("Pobyt nie istnieje.");
        }

        StayRules.EnsureCanCheckOut(stay);

        var today = DateOnly.FromDateTime(DateTime.Now);
        DateOnly actualCheckOutDate = StayRules.GetActualCheckOutDate(stay, today);

        if (actualCheckOutDate != stay.CheckOutDate)
        {
            stay.CheckOutDate = actualCheckOutDate;
            stay.TotalPrice = StayPriceCalculator.CalculateTotal(
                stay.CheckInDate,
                stay.CheckOutDate,
                stay.PricePerNight);
        }

        stay.Status = StayStatuses.CheckedOut;

        stay.CheckedOutAt = DateTime.UtcNow;

        stay.Room.CleaningStatus = RoomCleaningStatuses.Dirty;

        await HousekeepingTaskFactory.AddDepartureTaskAsync(_db, stay, today);

        await _db.SaveChangesAsync();
    }
}