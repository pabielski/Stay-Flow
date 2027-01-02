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
    private static void Update(
        Stay stay,
        DateOnly today,
        long? roomId = null,
        long? guestId = null,
        DateOnly? checkInDate = null,
        DateOnly? checkOutDate = null)
    {
        StayRules.EnsureCanUpdate(
            stay,
            currentGuestId: 1,
            newRoomId: roomId ?? stay.RoomId,
            newGuestId: guestId ?? 1,
            newCheckInDate: checkInDate ?? stay.CheckInDate,
            newCheckOutDate: checkOutDate ?? stay.CheckOutDate,
            today: today);
    }

    // Check in 

    [Fact]
    public void EnsureCanCheckInAtReception_OnArrivalDay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.Expected);

        StayRules.EnsureCanCheckIn(stay, today: new DateOnly(2026, 12, 10));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_DayBeforeArrival_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckIn(stay, today: new DateOnly(2026, 12, 9)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_OnDepartureDay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckIn(stay, today: new DateOnly(2026, 12, 13)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_CancelledStay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Cancelled);

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckIn(stay, today: new DateOnly(2026, 12, 10)));
    }

    [Fact]
    public void EnsureCanCheckInAtReception_RoomOutOfOrder_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Expected);
        stay.Room.TechnicalStatus = "out_of_order";

        Assert.Throws<ConflictException>(() =>
            StayRules.EnsureCanCheckIn(stay, today: new DateOnly(2026, 12, 10)));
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
    [Fact]
    public void GetActualCheckOutDate_EarlyDeparture_ReturnsToday()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        DateOnly result = StayRules.GetActualCheckOutDate(stay, today: new DateOnly(2026, 12, 12));

        Assert.Equal(new DateOnly(2026, 12, 12), result);
    }

    [Fact]
    public void GetActualCheckOutDate_DepartureOnArrivalDay_ReturnsOneNightLater()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        DateOnly result = StayRules.GetActualCheckOutDate(stay, today: new DateOnly(2026, 12, 10));

        Assert.Equal(new DateOnly(2026, 12, 11), result);
    }

    [Fact]
    public void GetActualCheckOutDate_OnTime_KeepsBookedDate()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        DateOnly result = StayRules.GetActualCheckOutDate(stay, today: new DateOnly(2026, 12, 13));

        Assert.Equal(new DateOnly(2026, 12, 13), result);
    }

    [Fact]
    public void GetActualCheckOutDate_LateCheckOut_KeepsBookedDate()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        DateOnly result = StayRules.GetActualCheckOutDate(stay, today: new DateOnly(2026, 12, 15));

        Assert.Equal(new DateOnly(2026, 12, 13), result);
    }


    // Update 

    [Fact]
    public void EnsureCanUpdate_ExpectedStay_AllFieldsChanged_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.Expected);

        Update(stay, today: new DateOnly(2026, 12, 5),
            roomId: 2, guestId: 2,
            checkInDate: new DateOnly(2026, 12, 11), checkOutDate: new DateOnly(2026, 12, 15));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_ExtendCheckOut_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Update(stay, today: new DateOnly(2026, 12, 11), checkOutDate: new DateOnly(2026, 12, 15));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_CheckOutToday_ThrowsValidation()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Assert.Throws<ValidationException>(() =>
            Update(stay, today: new DateOnly(2026, 12, 11), checkOutDate: new DateOnly(2026, 12, 11)));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_ChangeCheckIn_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Assert.Throws<ConflictException>(() =>
            Update(stay, today: new DateOnly(2026, 12, 11), checkInDate: new DateOnly(2026, 12, 9)));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_ChangeGuest_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Assert.Throws<ConflictException>(() =>
            Update(stay, today: new DateOnly(2026, 12, 11), guestId: 2));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_ChangeRoomOnArrivalDay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Update(stay, today: new DateOnly(2026, 12, 10), roomId: 2);
    }

    [Fact]
    public void EnsureCanUpdate_CheckedInStay_ChangeRoomAfterArrivalDay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);

        Assert.Throws<ConflictException>(() =>
            Update(stay, today: new DateOnly(2026, 12, 11), roomId: 2));
    }

    [Fact]
    public void EnsureCanUpdate_CheckedOutStay_NotesOnly_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.CheckedOut);

        Update(stay, today: new DateOnly(2026, 12, 20));
    }

    [Fact]
    public void EnsureCanUpdate_CancelledStay_ChangeDates_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Cancelled);

        Assert.Throws<ConflictException>(() =>
            Update(stay, today: new DateOnly(2026, 12, 5), checkOutDate: new DateOnly(2026, 12, 14)));
    }
    // Mark as paid

    [Fact]
    public void EnsureCanMarkAsPaid_UnpaidExpectedStay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.Expected);
        stay.PaymentStatus = PaymentStatuses.Unpaid;

        StayRules.EnsureCanMarkAsPaid(stay);
    }

    [Fact]
    public void EnsureCanMarkAsPaid_UnpaidCheckedOutStay_DoesNotThrow()
    {
        var stay = CreateStay(StayStatuses.CheckedOut);
        stay.PaymentStatus = PaymentStatuses.Unpaid;

        StayRules.EnsureCanMarkAsPaid(stay);
    }

    [Fact]
    public void EnsureCanMarkAsPaid_CancelledStay_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.Cancelled);
        stay.PaymentStatus = PaymentStatuses.Unpaid;

        Assert.Throws<ConflictException>(() => StayRules.EnsureCanMarkAsPaid(stay));
    }

    [Fact]
    public void EnsureCanMarkAsPaid_AlreadyPaid_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);
        stay.PaymentStatus = PaymentStatuses.Paid;

        Assert.Throws<ConflictException>(() => StayRules.EnsureCanMarkAsPaid(stay));
    }

    [Fact]
    public void EnsureCanMarkAsPaid_PaymentNotRequired_ThrowsConflict()
    {
        var stay = CreateStay(StayStatuses.CheckedIn);
        stay.PaymentStatus = PaymentStatuses.NotRequired;

        Assert.Throws<ConflictException>(() => StayRules.EnsureCanMarkAsPaid(stay));
    }
}