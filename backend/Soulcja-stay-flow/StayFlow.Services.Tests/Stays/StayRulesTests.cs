using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Tests.Stays;

public class StayRulesTests
{
    // Stay from 10 to 13 December 2026 in a working room.
    private static Stay CreateStay(string status)
    {
        return new Stay
        {
            Status = status,
            CheckInDate = new DateOnly(2026, 12, 10),
            CheckOutDate = new DateOnly(2026, 12, 13),
            Room = new Room { TechnicalStatus = "operational" },
        };
    }

    // Check in 

    [Fact]
    public void EnsureCanCheckInAtReception_OnArrivalDay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.Expected);

        StayRules.EnsureCanCheckInAtReception(stay, today: new DateOnly(2026, 12, 10));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_DayBeforeArrival_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckInAtReception(stay, today: new DateOnly(2026, 12, 9)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_OnDepartureDay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckInAtReception(stay, today: new DateOnly(2026, 12, 13)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_CancelledStay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Cancelled);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckInAtReception(stay, today: new DateOnly(2026, 12, 10)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_RoomOutOfOrder_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);
        stay.Room.TechnicalStatus = "out_of_order";

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckInAtReception(stay, today: new DateOnly(2026, 12, 10)));
    }

    // Check out

    [Fact]
    public void EnsureCanCheckOut_CheckedInStay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        StayRules.EnsureCanCheckOut(stay);
    }

    [Fact]
    public void EnsureCanCheckOut_ExpectedStay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Assert.Throws<ConflictException>(() => StayRules.EnsureCanCheckOut(stay));
    }

    // Cancel

    [Fact]
    public void EnsureCanCancel_CheckedInStay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Assert.Throws<ConflictException>(() => StayRules.EnsureCanCancel(stay));
    }

   

    [Fact]
    public void EnsureValidDatesForNewStay_ArrivalInPastDepartureInFuture_DoesNotThrow()
    {
        var today = new DateOnly(2026, 12, 10);

        StayRules.EnsureValidDatesForNewStay(
            checkInDate: today.AddDays(-1),
            checkOutDate: today.AddDays(1),
            today: today);
    }

    [Fact]
    public void EnsureValidDatesForNewStay_DepartureToday_ThrowsValidation()
    {
        var today = new DateOnly(2026, 12, 10);

        Assert.Throws<ValidationException>(() =>
            StayRules.EnsureValidDatesForNewStay(
                checkInDate: today.AddDays(-2),
                checkOutDate: today,
                today: today));
    }
}