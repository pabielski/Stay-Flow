using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace StayFlow.Services.Features.Rooms.Commands
{
    internal static class RoomCommandHelper
    {
        private const string DuplicateMessage = "Pokoj o tym numerze już istnieje w tym hotelu.";
        private const string RoomTypeNotFoundMessage = "Wskazany typ pokoju nie istnieje albo nie należy do tego hotelu.";

        public static void ApplyTo(Room room, RoomRequestBase request)
        {
            room.Number = request.Number.Trim();
            room.RoomTypeId = request.RoomTypeId;
            room.Floor = request.Floor;
            room.Notes = NormalizeOptional(request.Notes);
           
        }
        public static async Task EnsureUniqueAsync(StayFlowDbContext db, string number, long hotelId, long? excludeId = null)
        {
            var exists = await db.Rooms.AnyAsync(r =>
                r.Number == number &&
                r.HotelId == hotelId &&
                (excludeId == null || r.Id != excludeId));

            if (exists)
            {
                throw new ConflictException(DuplicateMessage);
            }

        }
        public static async Task<RoomType> EnsureRoomTypeAsync(StayFlowDbContext db, long hotelId, long roomTypeId)
        {
            var roomType = await db.RoomTypes.FirstOrDefaultAsync(rt =>
                rt.Id == roomTypeId &&
                rt.HotelId == hotelId &&
                rt.IsActive);

            if (roomType is null)
            {
                throw new ValidationException(RoomTypeNotFoundMessage);
            }

            return roomType;
        }
        public static async Task SaveAsync(StayFlowDbContext db)
        {
            try
            {
                await db.SaveChangesAsync();
            }
            catch (DbUpdateException ex) when (IsDuplicateRoom(ex))
            {
                throw new ConflictException(DuplicateMessage);
            }
        }
        private static bool IsDuplicateRoom(DbUpdateException ex) =>
       ex.InnerException is PostgresException
       {
           SqlState: PostgresErrorCodes.UniqueViolation,
           ConstraintName: "uq_rooms_hotel_number"
       };
        private static string? NormalizeOptional(string? value) =>
      string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }
}

