namespace StayFlow.Services.Common.Authorization;

public interface ICurrentUser
{
    long UserId { get; }
    long? HotelId { get; }
    bool HasPermission(string permission);
    bool CanAccessHotel(long hotelId);
}