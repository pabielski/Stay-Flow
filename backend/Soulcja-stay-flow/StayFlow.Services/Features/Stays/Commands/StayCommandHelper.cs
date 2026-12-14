using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Rooms;

namespace StayFlow.Services.Features.Stays.Commands;

internal static class StayCommandHelper
{
    public static async Task<Room> GetBookableRoomAsync(StayFlowDbContext db, ICurrentUser currentUser, long roomId)
    {
        var room = await db.Rooms
            .Include(r => r.RoomType)
            .Include(r => r.Hotel)
            .FirstOrDefaultAsync(r => r.Id == roomId);

        if (room == null)
        {
            throw new ValidationException("Wybrany pokój nie istnieje.");
        }

        if (!currentUser.CanAccessHotel(room.HotelId))
        {
            throw new ValidationException("Wybrany pokój nie istnieje.");
        }

        if (!room.IsActive || !room.Hotel.IsActive)
        {
            throw new ValidationException("Wybrany pokój jest nieaktywny.");
        }

        if (room.TechnicalStatus == RoomTechnicalStatuses.OutOfOrder)
        {
            throw new ValidationException("Pokój jest wyłączony z użytku i nie można go zarezerwować.");
        }

        return room;
    }

    public static async Task EnsureRoomIsFreeAsync(
        StayFlowDbContext db,
        long roomId,
        DateOnly checkInDate,
        DateOnly checkOutDate,
        long? excludeStayId)
    {
        var query = db.Stays.Where(s =>
            s.RoomId == roomId
            && s.Status != StayStatuses.Cancelled
            && s.CheckInDate < checkOutDate
            && checkInDate < s.CheckOutDate);

        if (excludeStayId != null)
        {
            query = query.Where(s => s.Id != excludeStayId.Value);
        }

        bool roomIsTaken = await query.AnyAsync();
        if (roomIsTaken)
        {
            throw new ConflictException("Pokój jest już zarezerwowany w wybranym terminie.");
        }
    }
    public static async Task<Guest> GetHotelGuestAsync(StayFlowDbContext db, long guestId, long hotelId)
    {
        var guest = await db.Guests
            .FirstOrDefaultAsync(g => g.Id == guestId && g.HotelId == hotelId);

        if (guest == null)
        {
            throw new ValidationException("Wybrany gość nie istnieje w tym hotelu.");
        }

        return guest;
    }
    public static async Task SaveAsync(StayFlowDbContext db)
    {
        try
        {
            await db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.ExclusionViolation,
            ConstraintName: "ex_stays_room_no_overlap"
        })
        {
            throw new ConflictException("Pokój jest już zarezerwowany w wybranym terminie.");
        }
    }
}