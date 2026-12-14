using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Users.Queries;
using StayFlow.Services.Features.Users.Commands;

namespace StayFlow.Api.Controllers;

[ApiController]
[Route("api/users")]
[Authorize(Policy = Permissions.UsersManage)]

public class UsersController : ControllerBase
{
    private readonly GetUsersHandler _getUsers;
    private readonly CreateUserHandler _createUser;
    private readonly UpdateUserHandler _updateUser;
    private readonly DeactivateUserHandler _deactivateUser;
    private readonly ActivateUserHandler _activateUser;


    public UsersController(
        GetUsersHandler getUsers,
        CreateUserHandler createUser,
        UpdateUserHandler updateUser,
        DeactivateUserHandler deactivateUser,
        ActivateUserHandler activateUser)
    {
        _getUsers = getUsers;
        _createUser = createUser;
        _updateUser = updateUser;
        _deactivateUser = deactivateUser;
        _activateUser = activateUser;
    }

    //get all
    [HttpGet]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _getUsers.HandleAsync();
        return Ok(users);
    }

    //create user
    [HttpPost]
    public async Task<IActionResult> Create(CreateUserRequest request)
    {
        var user = await _createUser.HandleAsync(request);
        return StatusCode(StatusCodes.Status201Created, user);
    }
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(long id, UpdateUserRequest request)
    {
        await _updateUser.HandleAsync(id, request);
        return NoContent();
    }

    [HttpPost("{id}/deactivate")]
    public async Task<IActionResult> Deactivate(long id)
    {
        await _deactivateUser.HandleAsync(id);
        return NoContent();
    }

    [HttpPost("{id}/activate")]
    public async Task<IActionResult> Activate(long id)
    {
        await _activateUser.HandleAsync(id);
        return NoContent();
    }
}
