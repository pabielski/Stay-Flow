using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Queries;

public class GetChecklistTemplateHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetChecklistTemplateHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<ChecklistTemplateDto> HandleAsync(long id)
    {
        var template = await ChecklistTemplateHelper.GetHotelTemplateAsync(_db, _currentUser, id);
        return template.ToDto();
    }
}