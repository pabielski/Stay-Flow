using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Stays;

public static class StayPriceCalculator
{
    public static int CountNights(DateOnly checkInDate, DateOnly checkOutDate)
    {
        return checkOutDate.DayNumber - checkInDate.DayNumber;
    }

    public static decimal CalculateTotal(DateOnly checkInDate, DateOnly checkOutDate, decimal pricePerNight)
    {
        int nights = CountNights(checkInDate, checkOutDate);
        if (nights <= 0)
        {
            throw new ValidationException("Data wyjazdu musi być późniejsza niż data przyjazdu.");
        }

        return nights * pricePerNight;
    }
}