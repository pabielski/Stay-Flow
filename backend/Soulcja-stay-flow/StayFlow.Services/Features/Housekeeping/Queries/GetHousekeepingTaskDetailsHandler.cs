using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Features.Housekeeping.Dtos;

namespace StayFlow.Services.Features.Housekeeping.Queries;

public class GetHousekeepingTaskDetailsHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public GetHousekeepingTaskDetailsHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<HousekeepingTaskDetailsDto> HandleAsync(long id)
    {
        var task = await HousekeepingTaskHelper.GetMyTaskAsync(_db, _currentUser, id);
        return task.ToDetailsDto();
    }
}