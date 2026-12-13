using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.Commands;
using StayFlow.Services.Features.Housekeeping.Queries;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api")]
public class HousekeepingController : ControllerBase
{
    private readonly GetHousekeepingStaffHandler _getStaff;
    private readonly GetHousekeepingTasksHandler _getTasks;
    private readonly AssignHousekeepingTaskHandler _assignTask;
    private readonly GetMyHousekeepingTasksHandler _getMyTasks;
    private readonly GetHousekeepingTaskDetailsHandler _getTaskDetails;
    private readonly StartHousekeepingTaskHandler _startTask;
    private readonly SetChecklistItemHandler _setChecklistItem;
    private readonly CompleteHousekeepingTaskHandler _completeTask;
    private readonly ApproveHousekeepingTaskHandler _approveTask;
    private readonly RequestReworkHousekeepingTaskHandler _requestRework;

    public HousekeepingController(
        GetHousekeepingStaffHandler getStaff,
        GetHousekeepingTasksHandler getTasks,
        AssignHousekeepingTaskHandler assignTask,
        GetMyHousekeepingTasksHandler getMyHousekeepingTasks,
        GetHousekeepingTaskDetailsHandler getHousekeepingTaskDetails,
        StartHousekeepingTaskHandler startHousekeepingTask,
        SetChecklistItemHandler setChecklistItem,
        CompleteHousekeepingTaskHandler completeHousekeepingTask,
        ApproveHousekeepingTaskHandler approveTask,
        RequestReworkHousekeepingTaskHandler requestRework
        )
    {
        _getStaff = getStaff;
        _getTasks = getTasks;
        _assignTask = assignTask;
        _getMyTasks = getMyHousekeepingTasks;
        _getTaskDetails = getHousekeepingTaskDetails;
        _startTask = startHousekeepingTask;
        _setChecklistItem = setChecklistItem;
        _completeTask = completeHousekeepingTask;
        _approveTask = approveTask;
        _requestRework = requestRework;
    }

    [HttpGet("hotels/{hotelId}/housekeeping/staff")]
    [Authorize(Policy = Permissions.HousekeepingManage)]
    public async Task<IActionResult> GetStaff(long hotelId)
    {
        var staff = await _getStaff.HandleAsync(hotelId);
        return Ok(staff);
    }

    [HttpGet("hotels/{hotelId}/housekeeping/tasks")]
    [Authorize(Policy = Permissions.HousekeepingManage)]
    public async Task<IActionResult> GetTasks(
        long hotelId,
        [FromQuery] string? status,
        [FromQuery] DateOnly? date)
    {
        var tasks = await _getTasks.HandleAsync(hotelId, status, date);
        return Ok(tasks);
    }

    [HttpPost("housekeeping/tasks/{id}/assign")]
    [Authorize(Policy = Permissions.HousekeepingManage)]
    public async Task<IActionResult> Assign(long id, AssignHousekeepingTaskRequest request)
    {
        await _assignTask.HandleAsync(id, request);
        return NoContent();
    }

    [HttpPost("housekeeping/tasks/{id}/approve")]
    [Authorize(Policy = Permissions.HousekeepingManage)]
    public async Task<IActionResult> Approve(long id, InspectHousekeepingTaskRequest request)
    {
        await _approveTask.HandleAsync(id, request);
        return NoContent();
    }

    [HttpPost("housekeeping/tasks/{id}/request-rework")]
    [Authorize(Policy = Permissions.HousekeepingManage)]
    public async Task<IActionResult> RequestRework(long id, InspectHousekeepingTaskRequest request)
    {
        await _requestRework.HandleAsync(id, request);
        return NoContent();
    }

    [HttpGet("housekeeping/my-tasks")]
    [Authorize(Policy = Permissions.HousekeepingWork)]
    public async Task<IActionResult> GetMyTasks()
    {
        var tasks = await _getMyTasks.HandleAsync();
        return Ok(tasks);
    }

    [HttpGet("housekeeping/tasks/{id}")]
    [Authorize(Policy = Permissions.HousekeepingWork)]
    public async Task<IActionResult> GetTaskDetails(long id)
    {
        var task = await _getTaskDetails.HandleAsync(id);
        return Ok(task);
    }

    [HttpPost("housekeeping/tasks/{id}/start")]
    [Authorize(Policy = Permissions.HousekeepingWork)]
    public async Task<IActionResult> Start(long id)
    {
        await _startTask.HandleAsync(id);
        return NoContent();
    }

    [HttpPut("housekeeping/tasks/{id}/items/{itemId}")]
    [Authorize(Policy = Permissions.HousekeepingWork)]
    public async Task<IActionResult> SetChecklistItem(long id, long itemId, SetChecklistItemRequest request)
    {
        await _setChecklistItem.HandleAsync(id, itemId, request);
        return NoContent();
    }

    [HttpPost("housekeeping/tasks/{id}/complete")]
    [Authorize(Policy = Permissions.HousekeepingWork)]
    public async Task<IActionResult> Complete(long id)
    {
        await _completeTask.HandleAsync(id);
        return NoContent();
    }
}