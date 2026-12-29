using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class ActivateChecklistTemplateHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public ActivateChecklistTemplateHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var template = await ChecklistTemplateHelper.GetHotelTemplateAsync(_db, _currentUser, id);

        if (template.IsActive)
        {
            return;
        }

        var currentActive = await _db.ChecklistTemplates
            .FirstOrDefaultAsync(t => t.HotelId == template.HotelId
                && t.TaskType == template.TaskType
                && t.IsActive);

        await using var transaction = await _db.Database.BeginTransactionAsync();

        if (currentActive != null)
        {
            currentActive.IsActive = false;
            await _db.SaveChangesAsync();
        }

        template.IsActive = true;
        await ChecklistTemplateCommandHelper.SaveAsync(_db);

        await transaction.CommitAsync();
    }
}