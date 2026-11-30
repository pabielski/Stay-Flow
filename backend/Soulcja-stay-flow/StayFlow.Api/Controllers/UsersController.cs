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


    public UsersController(GetUsersHandler getUsers, CreateUserHandler createUser )
    {
        _getUsers = getUsers;
        _createUser = createUser;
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

}
