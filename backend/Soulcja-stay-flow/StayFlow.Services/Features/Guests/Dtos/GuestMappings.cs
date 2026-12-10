using StayFlow.Data.Entities;
using StayFlow.Services.Features.Guests.Dtos;

namespace StayFlow.Services.Features.Guests;

public static class GuestMappings
{
    public static GuestDto ToDto(this Guest guest)
    {
        return new GuestDto
        {
            Id = guest.Id,
            HotelId = guest.HotelId,
            FirstName = guest.FirstName,
            LastName = guest.LastName,
            Email = guest.Email,
            Phone = guest.Phone
        };
    }
}