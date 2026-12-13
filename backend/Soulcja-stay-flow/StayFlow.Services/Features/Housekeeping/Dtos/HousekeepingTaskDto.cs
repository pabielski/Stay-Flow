namespace StayFlow.Services.Features.Housekeeping.Dtos;

public class HousekeepingTaskDto
{
    public long Id { get; set; }
    public long RoomId { get; set; }
    public string RoomNumber { get; set; } = null!;
    public string TaskType { get; set; } = null!;
    public string Status { get; set; } = null!;
    public DateOnly ScheduledDate { get; set; }
    public long? AssignedToUserId { get; set; }
    public string? AssignedToName { get; set; }
    public DateTime? StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public int ChecklistTotal { get; set; }
    public int ChecklistDone { get; set; }
    public string? InspectionNotes { get; set; }
}