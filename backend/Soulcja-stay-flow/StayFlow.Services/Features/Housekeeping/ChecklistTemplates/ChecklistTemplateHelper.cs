using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates;

internal static class ChecklistTemplateHelper
{
    public static async Task<ChecklistTemplate> GetHotelTemplateAsync(
        StayFlowDbContext db,
        ICurrentUser currentUser,
        long id)
    {
        var template = await db.ChecklistTemplates
            .Include(t => t.ChecklistTemplateItems)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (template == null)
        {
            throw new NotFoundException("Szablon checklisty nie istnieje.");
        }

        if (!currentUser.CanAccessHotel(template.HotelId))
        {
            throw new NotFoundException("Szablon checklisty nie istnieje.");
        }

        return template;
    }
}