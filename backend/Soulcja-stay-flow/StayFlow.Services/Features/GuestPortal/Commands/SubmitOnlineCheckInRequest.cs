using System.ComponentModel.DataAnnotations;
using StayFlow.Services.Features.Guests.Commands;

namespace StayFlow.Services.Features.GuestPortal.Commands;

public class SubmitOnlineCheckInRequest : GuestRequestBase
{
    public long TermsPageId { get; set; }

    public bool AcceptTerms { get; set; }

    public TimeOnly? EstimatedArrivalTime { get; set; }

    [MaxLength(1000, ErrorMessage = "Uwagi mogą mieć maksymalnie 1000 znaków.")]
    public string? GuestNotes { get; set; }
    public string? PaymentMethod { get; set; }
}