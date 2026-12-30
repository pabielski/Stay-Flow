namespace StayFlow.Services.Features.GuestPortal.Dtos;

public class GuestPortalTermsDto
{
    public long Id { get; set; }
    public string Title { get; set; } = null!;
    public string Content { get; set; } = null!;
}