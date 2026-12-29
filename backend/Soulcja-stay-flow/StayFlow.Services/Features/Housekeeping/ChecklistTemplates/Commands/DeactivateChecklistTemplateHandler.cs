using StayFlow.Data;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class DeactivateChecklistTemplateHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public DeactivateChecklistTemplateHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var template = await ChecklistTemplateHelper.GetHotelTemplateAsync(_db, _currentUser, id);

        template.IsActive = false;
        await _db.SaveChangesAsync();
    }
}