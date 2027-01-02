using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content;
using StayFlow.Services.Features.GuestPortal.Dtos;
using StayFlow.Services.Features.Guests;
using StayFlow.Services.Features.Guests.Dtos;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Features.GuestPortal.Queries;

public class GetGuestPortalHandler
{
    private readonly StayFlowDbContext _db;

    public GetGuestPortalHandler(StayFlowDbContext db)
    {
        _db = db;
    }

    public async Task<GuestPortalDto> HandleAsync(string token)
    {
        var stay = await _db.Stays
            .Include(s => s.Room)
                .ThenInclude(r => r.Hotel)
            .Include(s => s.StayGuests)
                .ThenInclude(sg => sg.Guest)
            .FirstOrDefaultAsync(s => s.CheckInToken == token);

        if (stay == null)
        {
            throw new NotFoundException("Nie znaleziono pobytu.");
        }

        var now = DateTime.Now;
        var today = DateOnly.FromDateTime(now);

        if (stay.Status == StayStatuses.Cancelled || today > stay.CheckOutDate)
        {
            throw new NotFoundException("Nie znaleziono pobytu.");
        }

        var room = stay.Room;
        var hotel = room.Hotel;

        var publishedDocuments = await _db.ContentPages
            .Where(p =>
                p.HotelId == hotel.Id
                && p.IsPublished
                && (p.PageType == ContentPageTypes.Terms
                    || p.PageType == ContentPageTypes.Privacy))
            .ToListAsync();

        var terms = publishedDocuments.FirstOrDefault(p => p.PageType == ContentPageTypes.Terms);
        var privacyPolicy = publishedDocuments.FirstOrDefault(p => p.PageType == ContentPageTypes.Privacy);

        var checkInBlockReason = StayRules.GetCheckInBlockReason(stay, today);

        var accessStatus = RoomAccessRules.GetStatus(stay, room, hotel, now);

        var dto = new GuestPortalDto
        {
            HotelName = hotel.Name,
            HotelCity = hotel.City,
            HotelAddress = hotel.Address,
            HotelPhone = hotel.Phone,
            HotelCheckInTime = hotel.CheckInTime,

            CheckInDate = stay.CheckInDate,
            CheckOutDate = stay.CheckOutDate,
            Status = stay.Status,
            PrimaryGuest = stay.StayGuests.First(sg => sg.IsPrimary).Guest.ToDto(),

            CanCheckInOnline = checkInBlockReason == null && terms != null,
            CheckInBlockReason = checkInBlockReason,
            TotalPrice = stay.TotalPrice,
            AccessStatus = accessStatus,
        };

        if (terms != null)
        {
            dto.Terms = new GuestPortalDocumentDto
            {
                Id = terms.Id,
                Title = terms.Title,
                Content = terms.Content,
            };
        }
        if (privacyPolicy != null)
        {
            dto.PrivacyPolicy = new GuestPortalDocumentDto
            {
                Id = privacyPolicy.Id,
                Title = privacyPolicy.Title,
                Content = privacyPolicy.Content,
            };
        }
        if (accessStatus.CanShowCode)
        {
            dto.RoomNumber = room.Number;
            dto.RoomAccessCode = stay.RoomAccessCode;
        }

        return dto;
    }
}