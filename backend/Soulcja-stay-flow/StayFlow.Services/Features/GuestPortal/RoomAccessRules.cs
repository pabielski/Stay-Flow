using StayFlow.Data.Entities;
using StayFlow.Services.Features.Rooms;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Features.GuestPortal;

public static class RoomAccessRules
{
    public static RoomAccessStatus GetStatus(Stay stay, Room room, Hotel hotel, DateTime now)
    {
        var status = new RoomAccessStatus();

        status.IsCheckedIn = stay.Status == StayStatuses.CheckedIn;

        status.IsPaid = stay.PaymentStatus == PaymentStatuses.Paid
            || stay.PaymentStatus == PaymentStatuses.NotRequired;

        status.IsRoomReady =
        (room.CleaningStatus == RoomCleaningStatuses.Clean || room.CleaningStatus == RoomCleaningStatuses.Inspected)
    &&  room.TechnicalStatus != RoomTechnicalStatuses.OutOfOrder;

        var today = DateOnly.FromDateTime(now);
        var timeNow = TimeOnly.FromDateTime(now);

        if (today > stay.CheckInDate)
        {
            status.IsCheckInTimeReached = true;
        }
        else if (today == stay.CheckInDate)
        {
            status.IsCheckInTimeReached = timeNow >= hotel.CheckInTime;
        }
        else
        {
            status.IsCheckInTimeReached = false;
        }

        return status;
    }
}