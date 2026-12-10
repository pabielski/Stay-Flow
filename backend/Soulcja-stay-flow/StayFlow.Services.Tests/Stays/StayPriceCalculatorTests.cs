using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Stays;

namespace StayFlow.Services.Tests.Stays;

public class StayPriceCalculatorTests
{
    [Fact]
    public void CalculateTotal_ThreeNights_ReturnsThreeTimesPrice()
    {
        // Arrange
        var checkInDate = new DateOnly(2026, 12, 10);
        var checkOutDate = new DateOnly(2026, 12, 13);

        // Act
        decimal total = StayPriceCalculator.CalculateTotal(checkInDate, checkOutDate, 250.00m);

        // Assert
        Assert.Equal(750.00m, total);
    }

    [Fact]
    public void CalculateTotal_OverNewYear_CountsNightsAcrossYears()
    {
        var checkInDate = new DateOnly(2026, 12, 30);
        var checkOutDate = new DateOnly(2027, 1, 2);

        decimal total = StayPriceCalculator.CalculateTotal(checkInDate, checkOutDate, 100.00m);

        Assert.Equal(300.00m, total);
    }

    [Fact]
    public void CountNights_LeapYear_IncludesFebruary29()
    {
        var checkInDate = new DateOnly(2028, 2, 28);
        var checkOutDate = new DateOnly(2028, 3, 1);

        int nights = StayPriceCalculator.CountNights(checkInDate, checkOutDate);

        Assert.Equal(2, nights);
    }

    [Fact]
    public void CalculateTotal_SameDay_ThrowsValidationException()
    {
        var date = new DateOnly(2026, 12, 10);

        Assert.Throws<ValidationException>(() =>
            StayPriceCalculator.CalculateTotal(date, date, 250.00m));
    }

    [Fact]
    public void CalculateTotal_CheckOutBeforeCheckIn_ThrowsValidationException()
    {
        var checkInDate = new DateOnly(2026, 12, 13);
        var checkOutDate = new DateOnly(2026, 12, 10);

        Assert.Throws<ValidationException>(() =>
            StayPriceCalculator.CalculateTotal(checkInDate, checkOutDate, 250.00m));
    }

    [Fact]
    public void CalculateTotal_ZeroPrice_ReturnsZero()
    {
        var checkInDate = new DateOnly(2026, 12, 10);
        var checkOutDate = new DateOnly(2026, 12, 13);

        decimal total = StayPriceCalculator.CalculateTotal(checkInDate, checkOutDate, 0m);

        Assert.Equal(0m, total);
    }
}