namespace StayFlow.Services.Features.Content;

public static class ContentPageTypes
{
    public const string Terms = "terms";
    public const string Privacy = "privacy";
    public const string Info = "info";

    public static readonly string[] All = { Terms, Privacy, Info };

    public static bool IsValid(string pageType)
    {
        return All.Contains(pageType);
    }
}