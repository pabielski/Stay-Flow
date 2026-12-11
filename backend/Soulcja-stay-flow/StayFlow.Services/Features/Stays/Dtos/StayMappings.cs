using StayFlow.Data.Entities;
using StayFlow.Services.Features.Guests;
using StayFlow.Services.Features.Stays.Dtos;

namespace StayFlow.Services.Features.Stays;

public static class StayMappings
{
    public static StayDto ToDto(this Stay stay)
    {
        Guest primaryGuest = stay.StayGuests.First(sg => sg.IsPrimary).Guest;

        return new StayDto
        {
            Id = stay.Id,
            RoomId = stay.RoomId,
            RoomNumber = stay.Room.Number,
            PrimaryGuest = primaryGuest.ToDto(),
            CheckInDate = stay.CheckInDate,
            CheckOutDate = stay.CheckOutDate,
            PricePerNight = stay.PricePerNight,
            TotalPrice = stay.TotalPrice,
            Status = stay.Status,
            PaymentStatus = stay.PaymentStatus,
            Notes = stay.Notes,
        };
    }
}