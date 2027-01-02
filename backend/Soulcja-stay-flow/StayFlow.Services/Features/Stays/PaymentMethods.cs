namespace StayFlow.Services.Features.Stays;

public static class PaymentMethods
{
    public const string Blik = "blik";
    public const string Offline = "offline";

    public static bool IsValid(string method)
    {
        return method == Blik || method == Offline;
    }
}