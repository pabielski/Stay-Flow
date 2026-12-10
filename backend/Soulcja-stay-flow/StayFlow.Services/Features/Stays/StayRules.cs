using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Stays;

// Business rules for stays. "today" is a parameter, so tests do not depend on the current date.
public static class StayRules
{
    public static void EnsureValidDatesForNewStay(DateOnly checkInDate, DateOnly checkOutDate, DateOnly today)
    {
        if (checkOutDate <= checkInDate)
        {
            throw new ValidationException("Data wyjazdu musi być późniejsza niż data przyjazdu.");
        }

        if (checkOutDate <= today)
        {
            throw new ValidationException("Data wyjazdu musi być późniejsza niż dzisiejsza.");
        }
    }

    public static void EnsureCanCheckInAtReception(Stay stay, DateOnly today)
    {
        if (stay.Status != StayStatuses.Expected)
        {
            throw new ConflictException("Można zameldować tylko pobyt oczekujący na przyjazd.");
        }

        if (today < stay.CheckInDate)
        {
            throw new ConflictException(
                "Zameldowanie jest możliwe od dnia przyjazdu (" + stay.CheckInDate.ToString("dd.MM.yyyy") + ").");
        }

        if (today >= stay.CheckOutDate)
        {
            throw new ConflictException("Termin pobytu już minął.");
        }

        // The room may have broken down after the booking was made.
        if (stay.Room.TechnicalStatus == "out_of_order")
        {
            throw new ConflictException("Pokój jest wyłączony z użytku. Przenieś gościa do innego pokoju.");
        }
    }

    public static void EnsureCanCheckOut(Stay stay)
    {
        if (stay.Status != StayStatuses.CheckedIn)
        {
            throw new ConflictException("Można wymeldować tylko zameldowany pobyt.");
        }
    }

    public static void EnsureCanCancel(Stay stay)
    {
        if (stay.Status != StayStatuses.Expected)
        {
            throw new ConflictException("Można anulować tylko pobyt oczekujący na przyjazd.");
        }
    }
}