using System;
using System.Collections.Generic;
using System.Text;

namespace StayFlow.Services.Features.RoomTypes.Commands
{
    public class CreateRoomTypeRequest : RoomTypeRequestBase
    {
        public int HotelId { get; set; }
    }
}
