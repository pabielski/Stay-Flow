using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;


namespace StayFlow.Services.Features.RoomTypes.Commands
{
    internal static class RoomTypeCommandHelper
    {
        private const string DuplicateMessage = "Typ pokoju o tej nazwie już istnieje w tym hotelu.";


        public static void ApplyTo(RoomType roomType, RoomTypeRequestBase request)
        {
            roomType.Name = request.Name.Trim();
            roomType.Description = NormalizeOptional(request.Description);
            roomType.MaxOccupancy = request.MaxOccupancy;
            roomType.SizeM2 = request.SizeM2;
            roomType.PricePerNight = request.PricePerNight;
        }
        public static async Task EnsureUniqueAsync(StayFlowDbContext db, string name, long hotelId, long? excludeId = null)
        {
            var exists = await db.RoomTypes.AnyAsync(r =>
                r.Name == name &&
                r.HotelId == hotelId &&
                (excludeId == null || r.Id != excludeId));

            if (exists)
            {
                throw new ConflictException(DuplicateMessage);
            }

        }
        public static async Task SaveAsync(StayFlowDbContext db)
        {
            try
            {
                await db.SaveChangesAsync();
            }
            catch (DbUpdateException ex) when (IsDuplicateRoomType(ex))
            {
                throw new ConflictException(DuplicateMessage);
            }
        }
        private static bool IsDuplicateRoomType(DbUpdateException ex) =>
       ex.InnerException is PostgresException
       {
           SqlState: PostgresErrorCodes.UniqueViolation,
           ConstraintName: "uq_room_types_hotel_name"
       };
        private static string? NormalizeOptional(string? value) =>
      string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }
}
