namespace StayFlow.Services.Features.Housekeeping;

public static class HousekeepingTaskTypes
{
    public const string Departure = "departure";
    public const string StayOver = "stay_over";

    public static bool IsValid(string taskType)
    {
        return taskType == Departure || taskType == StayOver;
    }
}