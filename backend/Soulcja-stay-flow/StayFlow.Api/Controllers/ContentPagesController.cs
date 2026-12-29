using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Content.Commands;
using StayFlow.Services.Features.Content.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api")]
[Authorize(Policy = Permissions.ContentManage)]
public class ContentPagesController : ControllerBase
{
    private readonly GetContentPagesHandler _getPages;
    private readonly GetContentPageVersionsHandler _getVersions;
    private readonly CreateContentPageVersionHandler _createVersion;
    private readonly PublishContentPageHandler _publish;

    public ContentPagesController(
        GetContentPagesHandler getPages,
        GetContentPageVersionsHandler getVersions,
        CreateContentPageVersionHandler createVersion,
        PublishContentPageHandler publish)
    {
        _getPages = getPages;
        _getVersions = getVersions;
        _createVersion = createVersion;
        _publish = publish;
    }

    [HttpGet("hotels/{hotelId}/content-pages")]
    public async Task<IActionResult> GetPages(long hotelId)
    {
        var pages = await _getPages.HandleAsync(hotelId);
        return Ok(pages);
    }

    [HttpGet("hotels/{hotelId}/content-pages/{pageType}")]
    public async Task<IActionResult> GetVersions(long hotelId, string pageType)
    {
        var versions = await _getVersions.HandleAsync(hotelId, pageType);
        return Ok(versions);
    }

    [HttpPost("hotels/{hotelId}/content-pages/{pageType}/versions")]
    public async Task<IActionResult> CreateVersion(
        long hotelId,
        string pageType,
        CreateContentPageVersionRequest request)
    {
        var version = await _createVersion.HandleAsync(hotelId, pageType, request);
        return StatusCode(StatusCodes.Status201Created, version);
    }

    [HttpPost("content-pages/{id}/publish")]
    public async Task<IActionResult> Publish(long id)
    {
        await _publish.HandleAsync(id);
        return NoContent();
    }
}