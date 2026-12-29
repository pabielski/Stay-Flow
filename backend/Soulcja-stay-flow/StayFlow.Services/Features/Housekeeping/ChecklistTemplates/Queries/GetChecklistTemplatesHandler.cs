using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Queries;

public class GetChecklistTemplatesHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetChecklistTemplatesHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<List<ChecklistTemplateDto>> HandleAsync(long hotelId)
    {
        if (!_currentUser.CanAccessHotel(hotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        var templates = await _db.ChecklistTemplates
            .Include(t => t.ChecklistTemplateItems)
            .Where(t => t.HotelId == hotelId)
            .OrderBy(t => t.Name)
            .ToListAsync();

        return templates.Select(t => t.ToDto()).ToList();
    }
}