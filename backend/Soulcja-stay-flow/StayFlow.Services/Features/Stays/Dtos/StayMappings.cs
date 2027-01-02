using StayFlow.Data.Entities;
using StayFlow.Services.Features.Guests;
using StayFlow.Services.Features.Stays.Dtos;

namespace StayFlow.Services.Features.Stays;

public static class StayMappings
{
    public static StayDto ToDto(this Stay stay)
    {
        var dto = new StayDto();
        FillStayFields(dto, stay);
        return dto;
    }

    public static StayDetailsDto ToDetailsDto(this Stay stay)
    {
        var dto = new StayDetailsDto();
        FillStayFields(dto, stay);

 
        dto.HotelId = stay.Room.HotelId;
        dto.CheckInToken = stay.CheckInToken;
        dto.RoomAccessCode = stay.RoomAccessCode;

        if (stay.OnlineCheckIn != null)
        {
            dto.OnlineCheckIn = new OnlineCheckInDto
            {
                Method = stay.OnlineCheckIn.Method,
                CompletedAt = stay.OnlineCheckIn.CompletedAt,
                EstimatedArrivalTime = stay.OnlineCheckIn.EstimatedArrivalTime,
                GuestNotes = stay.OnlineCheckIn.GuestNotes,
                TermsVersion = stay.OnlineCheckIn.TermsPage?.Version,
            };
        }

        return dto;
    }

    // Fields shared by the list and the details.
    private static void FillStayFields(StayDto dto, Stay stay)
    {
        Guest primaryGuest = stay.StayGuests.First(sg => sg.IsPrimary).Guest;

        dto.Id = stay.Id;
        dto.RoomId = stay.RoomId;
        dto.RoomNumber = stay.Room.Number;
        dto.PrimaryGuest = primaryGuest.ToDto();
        dto.CheckInDate = stay.CheckInDate;
        dto.CheckOutDate = stay.CheckOutDate;
        dto.PricePerNight = stay.PricePerNight;
        dto.TotalPrice = stay.TotalPrice;
        dto.Status = stay.Status;
        dto.PaymentStatus = stay.PaymentStatus;
        dto.Notes = stay.Notes;
    }
}