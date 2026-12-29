using System;
using System.Collections.Generic;
using System.Text;

namespace StayFlow.Services.Common.Authorization;

public static class Permissions
{
    public const string HotelsView = "hotels.view";
    public const string HotelsManage = "hotels.manage";
    public const string HotelsAll = "hotels.all";
    public const string RoomTypesManage = "room_types.manage";
    public const string UsersManage = "users.manage";
    public const string RoomsManage = "rooms.manage";
    public const string GuestsManage = "guests.manage";
    public const string StaysManage = "stays.manage";
    public const string HousekeepingWork = "housekeeping.work";
    public const string HousekeepingManage = "housekeeping.manage";
    public const string ContentManage = "content.manage";

    public static readonly string[] All =
    {
        HotelsView,
        HotelsManage,
        HotelsAll,
        RoomTypesManage,
        UsersManage,
        RoomsManage,
        GuestsManage,
        StaysManage,
        HousekeepingWork,
        HousekeepingManage,
        ContentManage
    };
}
