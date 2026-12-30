namespace StayFlow.Services.Features.GuestPortal;

public class RoomAccessStatus
{
    public bool IsCheckedIn { get; set; }
    public bool IsPaid { get; set; }
    public bool IsRoomReady { get; set; }
    public bool IsCheckInTimeReached { get; set; }

    public bool CanShowCode => IsCheckedIn && IsPaid && IsRoomReady && IsCheckInTimeReached;
}