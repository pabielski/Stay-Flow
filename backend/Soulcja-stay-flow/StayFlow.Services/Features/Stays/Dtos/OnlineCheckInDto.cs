namespace StayFlow.Services.Features.Stays.Dtos;

public class OnlineCheckInDto
{
    public string Method { get; set; } = null!;
    public DateTime CompletedAt { get; set; }
    public TimeOnly? EstimatedArrivalTime { get; set; }
    public string? GuestNotes { get; set; }
    public int? TermsVersion { get; set; }
}