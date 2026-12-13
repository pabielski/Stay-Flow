using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping;

internal static class HousekeepingTaskHelper
{
    public static async Task<HousekeepingTask> GetMyTaskAsync(StayFlowDbContext db, ICurrentUser currentUser, long id)
    {
        var task = await db.HousekeepingTasks
            .Include(t => t.Room)
            .Include(t => t.HousekeepingTaskChecklistItems)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task == null)
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        if (task.AssignedToUserId != currentUser.UserId)
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        return task;
    }

    public static async Task<HousekeepingTask> GetHotelTaskAsync(StayFlowDbContext db, ICurrentUser currentUser, long id)
    {
        var task = await db.HousekeepingTasks
            .Include(t => t.Room)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task == null)
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        if (!currentUser.CanAccessHotel(task.Room.HotelId))
        {
            throw new NotFoundException("Zadanie nie istnieje.");
        }

        return task;
    }
}