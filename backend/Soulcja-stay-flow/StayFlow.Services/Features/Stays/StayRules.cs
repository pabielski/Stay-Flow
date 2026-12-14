using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Rooms;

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
        if (stay.Room.TechnicalStatus == RoomTechnicalStatuses.OutOfOrder)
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
    public static DateOnly GetActualCheckOutDate(Stay stay, DateOnly today)
    {
        if (today >= stay.CheckOutDate)
        {
            return stay.CheckOutDate;
        }

        DateOnly minimumCheckOutDate = stay.CheckInDate.AddDays(1);
        if (today < minimumCheckOutDate)
        {
            return minimumCheckOutDate;
        }

        return today;
    }
    public static void EnsureCanUpdate(
        Stay stay,
        long currentGuestId,
        long newRoomId,
        long newGuestId,
        DateOnly newCheckInDate,
        DateOnly newCheckOutDate,
        DateOnly today)
    {
        bool roomChanged = newRoomId != stay.RoomId;
        bool guestChanged = newGuestId != currentGuestId;
        bool checkInChanged = newCheckInDate != stay.CheckInDate;
        bool checkOutChanged = newCheckOutDate != stay.CheckOutDate;

        if (stay.Status == StayStatuses.Expected)
        {
            if (checkInChanged || checkOutChanged)
            {
                EnsureValidDatesForNewStay(newCheckInDate, newCheckOutDate, today);
            }
            return;
        }

        if (stay.Status == StayStatuses.CheckedIn)
        {
            if (guestChanged)
            {
                throw new ConflictException("Nie można zmienić gościa w zameldowanym pobycie.");
            }

            if (checkInChanged)
            {
                throw new ConflictException("Nie można zmienić daty przyjazdu w zameldowanym pobycie.");
            }

            if (roomChanged && stay.CheckInDate != today)
            {
                throw new ConflictException("Pokój zameldowanego gościa można zmienić tylko w dniu przyjazdu.");
            }

            if (checkOutChanged && newCheckOutDate <= today)
            {
                throw new ValidationException(
                    "Nowa data wyjazdu musi być późniejsza niż dzisiejsza. Jeśli gość wyjeżdża dziś, użyj wymeldowania.");
            }
            return;
        }

        if (roomChanged || guestChanged || checkInChanged || checkOutChanged)
        {
            throw new ConflictException("W zakończonym lub anulowanym pobycie można zmienić tylko uwagi.");
        }
    }
}