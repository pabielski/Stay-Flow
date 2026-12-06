using StayFlow.Data.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace StayFlow.Services.Features.Rooms.Dtos
{
    public static class RoomMappings
    {
        public static RoomDto ToDto(this Room room) => new RoomDto
        {
            Id = room.Id,
            HotelId = room.HotelId,
            RoomTypeId = room.RoomTypeId,
            RoomTypeName = room.RoomType.Name,
            Number = room.Number,
            Floor = room.Floor,
            CleaningStatus = room.CleaningStatus,
            TechnicalStatus = room.TechnicalStatus,
            Notes = room.Notes,
            IsActive = room.IsActive
        };
    }
}
