using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api")]
[Authorize(Policy = Permissions.HousekeepingManage)]
public class ChecklistTemplatesController : ControllerBase
{
    private readonly GetChecklistTemplatesHandler _getTemplates;
    private readonly GetChecklistTemplateHandler _getTemplate;
    private readonly CreateChecklistTemplateHandler _createTemplate;
    private readonly UpdateChecklistTemplateHandler _updateTemplate;
    private readonly ActivateChecklistTemplateHandler _activateTemplate;
    private readonly DeactivateChecklistTemplateHandler _deactivateTemplate;

    public ChecklistTemplatesController(
        GetChecklistTemplatesHandler getTemplates,
        GetChecklistTemplateHandler getTemplate,
        CreateChecklistTemplateHandler createTemplate,
        UpdateChecklistTemplateHandler updateTemplate,
        ActivateChecklistTemplateHandler activateTemplate,
        DeactivateChecklistTemplateHandler deactivateTemplate)
    {
        _getTemplates = getTemplates;
        _getTemplate = getTemplate;
        _createTemplate = createTemplate;
        _updateTemplate = updateTemplate;
        _activateTemplate = activateTemplate;
        _deactivateTemplate = deactivateTemplate;
    }

    [HttpGet("hotels/{hotelId}/checklist-templates")]
    public async Task<IActionResult> GetTemplates(long hotelId)
    {
        var templates = await _getTemplates.HandleAsync(hotelId);
        return Ok(templates);
    }

    [HttpGet("checklist-templates/{id}")]
    public async Task<IActionResult> GetTemplate(long id)
    {
        var template = await _getTemplate.HandleAsync(id);
        return Ok(template);
    }

    [HttpPost("checklist-templates")]
    public async Task<IActionResult> Create(CreateChecklistTemplateRequest request)
    {
        var template = await _createTemplate.HandleAsync(request);
        return StatusCode(StatusCodes.Status201Created, template);
    }

    [HttpPut("checklist-templates/{id}")]
    public async Task<IActionResult> Update(long id, UpdateChecklistTemplateRequest request)
    {
        await _updateTemplate.HandleAsync(id, request);
        return NoContent();
    }

    [HttpPost("checklist-templates/{id}/activate")]
    public async Task<IActionResult> Activate(long id)
    {
        await _activateTemplate.HandleAsync(id);
        return NoContent();
    }

    [HttpPost("checklist-templates/{id}/deactivate")]
    public async Task<IActionResult> Deactivate(long id)
    {
        await _deactivateTemplate.HandleAsync(id);
        return NoContent();
    }
}