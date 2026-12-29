using StayFlow.Data;
using StayFlow.Services.Common.Authorization;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class UpdateChecklistTemplateHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public UpdateChecklistTemplateHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id, UpdateChecklistTemplateRequest request)
    {
        var template = await ChecklistTemplateHelper.GetHotelTemplateAsync(_db, _currentUser, id);

        ChecklistTemplateCommandHelper.EnsureValidTaskType(request.TaskType);

        template.Name = request.Name.Trim();
        template.TaskType = request.TaskType;
        ChecklistTemplateCommandHelper.ReplaceItems(_db, template, request.Items);

        await ChecklistTemplateCommandHelper.SaveAsync(_db);
    }
}