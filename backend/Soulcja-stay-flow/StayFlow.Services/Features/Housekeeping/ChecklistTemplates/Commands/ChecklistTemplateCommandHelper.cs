using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

internal static class ChecklistTemplateCommandHelper
{
    public static void EnsureValidTaskType(string taskType)
    {
        if (!HousekeepingTaskTypes.IsValid(taskType))
        {
            throw new ValidationException("Nieznany typ zadania.");
        }
    }
    public static void ReplaceItems(
        StayFlowDbContext db,
        ChecklistTemplate template,
        List<ChecklistTemplateItemRequest> items)
    {
        var oldItems = template.ChecklistTemplateItems.ToList();
        db.ChecklistTemplateItems.RemoveRange(oldItems);

        for (int i = 0; i < items.Count; i++)
        {
            template.ChecklistTemplateItems.Add(new ChecklistTemplateItem
            {
                Position = (short)(i + 1),
                Description = items[i].Description.Trim(),
                IsRequired = items[i].IsRequired,
            });
        }
    }

    public static async Task SaveAsync(StayFlowDbContext db)
    {
        try
        {
            await db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (IsUniqueViolation(ex, "uq_checklist_templates_hotel_name"))
        {
            throw new ConflictException("Szablon o tej nazwie już istnieje w tym hotelu.");
        }
        catch (DbUpdateException ex) when (IsUniqueViolation(ex, "uq_checklist_templates_one_active"))
        {
            throw new ConflictException("W tym hotelu jest już aktywny szablon tego typu.");
        }
    }

    private static bool IsUniqueViolation(DbUpdateException ex, string constraintName)
    {
        return ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation
            && pg.ConstraintName == constraintName;
    }
}