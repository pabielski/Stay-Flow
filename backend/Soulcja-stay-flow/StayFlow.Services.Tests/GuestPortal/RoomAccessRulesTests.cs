using StayFlow.Data.Entities;
using StayFlow.Services.Features.GuestPortal;
using StayFlow.Services.Features.Rooms;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Tests.GuestPortal;

public class RoomAccessRulesTests
{
    private static readonly DateOnly ArrivalDay = new(2027, 1, 15);
    private static readonly TimeOnly HotelCheckInTime = new(15, 0);

    private static Stay CreateStay(
        string status = StayStatuses.CheckedIn,
        string paymentStatus = PaymentStatuses.Paid)
    {
        return new Stay
        {
            Status = status,
            PaymentStatus = paymentStatus,
            CheckInDate = ArrivalDay,
            CheckOutDate = ArrivalDay.AddDays(3),
        };
    }

    private static Room CreateRoom(
        string cleaningStatus = RoomCleaningStatuses.Clean,
        string technicalStatus = "operational")
    {
        return new Room
        {
            CleaningStatus = cleaningStatus,
            TechnicalStatus = technicalStatus,
        };
    }

    private static Hotel CreateHotel()
    {
        return new Hotel { CheckInTime = HotelCheckInTime };
    }

    private static DateTime AtArrivalDay(int hour, int minute)
    {
        return ArrivalDay.ToDateTime(new TimeOnly(hour, minute));
    }



    [Fact]
    public void GetStatus_AllConditionsMet_CanShowCode()
    {
        var status = RoomAccessRules.GetStatus(CreateStay(), CreateRoom(), CreateHotel(), AtArrivalDay(16, 0));

        Assert.True(status.CanShowCode);
    }



    [Fact]
    public void GetStatus_NotCheckedInYet_CannotShowCode()
    {
        var stay = CreateStay(status: StayStatuses.Expected);

        var status = RoomAccessRules.GetStatus(stay, CreateRoom(), CreateHotel(), AtArrivalDay(16, 0));

        Assert.False(status.IsCheckedIn);
        Assert.False(status.CanShowCode);
    }



    [Fact]
    public void GetStatus_Unpaid_CannotShowCode()
    {
        var stay = CreateStay(paymentStatus: PaymentStatuses.Unpaid);

        var status = RoomAccessRules.GetStatus(stay, CreateRoom(), CreateHotel(), AtArrivalDay(16, 0));

        Assert.False(status.IsPaid);
        Assert.False(status.CanShowCode);
    }

    [Fact]
    public void GetStatus_PaymentNotRequired_IsPaid()
    {
        var stay = CreateStay(paymentStatus: PaymentStatuses.NotRequired);

        var status = RoomAccessRules.GetStatus(stay, CreateRoom(), CreateHotel(), AtArrivalDay(16, 0));

        Assert.True(status.IsPaid);
    }



    [Fact]
    public void GetStatus_RoomDirty_CannotShowCode()
    {
        var room = CreateRoom(cleaningStatus: RoomCleaningStatuses.Dirty);

        var status = RoomAccessRules.GetStatus(CreateStay(), room, CreateHotel(), AtArrivalDay(16, 0));

        Assert.False(status.IsRoomReady);
        Assert.False(status.CanShowCode);
    }

    [Fact]
    public void GetStatus_RoomInspected_IsRoomReady()
    {
        var room = CreateRoom(cleaningStatus: RoomCleaningStatuses.Inspected);

        var status = RoomAccessRules.GetStatus(CreateStay(), room, CreateHotel(), AtArrivalDay(16, 0));

        Assert.True(status.IsRoomReady);
    }

    [Fact]
    public void GetStatus_RoomCleanButOutOfOrder_IsNotRoomReady()
    {
        var room = CreateRoom(cleaningStatus: RoomCleaningStatuses.Clean, technicalStatus: "out_of_order");

        var status = RoomAccessRules.GetStatus(CreateStay(), room, CreateHotel(), AtArrivalDay(16, 0));

        Assert.False(status.IsRoomReady);
    }

    [Fact]
    public void GetStatus_RoomNeedsRepair_IsStillRoomReady()
    {
        var room = CreateRoom(technicalStatus: "needs_repair");

        var status = RoomAccessRules.GetStatus(CreateStay(), room, CreateHotel(), AtArrivalDay(16, 0));

        Assert.True(status.IsRoomReady);
    }


    [Fact]
    public void GetStatus_ArrivalDayBeforeCheckInTime_TimeNotReached()
    {
        var status = RoomAccessRules.GetStatus(CreateStay(), CreateRoom(), CreateHotel(), AtArrivalDay(14, 59));

        Assert.False(status.IsCheckInTimeReached);
        Assert.False(status.CanShowCode);
    }

    [Fact]
    public void GetStatus_ArrivalDayExactlyAtCheckInTime_TimeReached()
    {
        var status = RoomAccessRules.GetStatus(CreateStay(), CreateRoom(), CreateHotel(), AtArrivalDay(15, 0));

        Assert.True(status.IsCheckInTimeReached);
    }

    [Fact]
    public void GetStatus_DayAfterArrivalInTheMorning_TimeReached()
    {
        var dayAfterMorning = ArrivalDay.AddDays(1).ToDateTime(new TimeOnly(9, 0));

        var status = RoomAccessRules.GetStatus(CreateStay(), CreateRoom(), CreateHotel(), dayAfterMorning);

        Assert.True(status.IsCheckInTimeReached);
    }

    [Fact]
    public void GetStatus_DayBeforeArrival_TimeNotReached()
    {
        var dayBeforeEvening = ArrivalDay.AddDays(-1).ToDateTime(new TimeOnly(20, 0));

        var status = RoomAccessRules.GetStatus(CreateStay(), CreateRoom(), CreateHotel(), dayBeforeEvening);

        Assert.False(status.IsCheckInTimeReached);
    }
}