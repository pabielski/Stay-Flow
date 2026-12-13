namespace StayFlow.Services.Features.Housekeeping.Dtos;

public class HousekeepingTaskDetailsDto
{
    public long Id { get; set; }
    public string RoomNumber { get; set; } = null!;
    public string Status { get; set; } = null!;
    public DateOnly ScheduledDate { get; set; }
    public DateTime? StartedAt { get; set; }
    public List<ChecklistItemDto> Items { get; set; } = [];
    public string? InspectionNotes { get; set; }
}

public class ChecklistItemDto
{
    public long Id { get; set; }
    public short Position { get; set; }
    public string Description { get; set; } = null!;
    public bool IsRequired { get; set; }
    public bool IsDone { get; set; }
}