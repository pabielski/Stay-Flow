using System.Security.Cryptography;

namespace StayFlow.Services.Features.Stays;

public static class RoomAccessCodeGenerator
{
    public static string Generate()
    {
        int number = RandomNumberGenerator.GetInt32(0, 1_000_000);
        return number.ToString("D6");
    }
}