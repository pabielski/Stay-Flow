using Microsoft.EntityFrameworkCore;
using StayFlow.Data;
using StayFlow.Data.Entities;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Dtos;

namespace StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;

public class CreateChecklistTemplateHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public CreateChecklistTemplateHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<ChecklistTemplateDto> HandleAsync(CreateChecklistTemplateRequest request)
    {
        if (!_currentUser.CanAccessHotel(request.HotelId))
        {
            throw new ForbiddenException("Brak dostępu do tego hotelu.");
        }

        bool hotelExists = await _db.Hotels.AnyAsync(h => h.Id == request.HotelId && h.IsActive);
        if (!hotelExists)
        {
            throw new ValidationException("Wskazany hotel nie istnieje albo jest nieaktywny.");
        }

        ChecklistTemplateCommandHelper.EnsureValidTaskType(request.TaskType);

        var template = new ChecklistTemplate
        {
            HotelId = request.HotelId,
            Name = request.Name.Trim(),
            TaskType = request.TaskType,
            IsActive = false,
        };

        ChecklistTemplateCommandHelper.ReplaceItems(_db, template, request.Items);

        _db.ChecklistTemplates.Add(template);
        await ChecklistTemplateCommandHelper.SaveAsync(_db);

        return template.ToDto();
    }
}