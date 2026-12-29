using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Content;

public static class ContentPageRules
{
    public static int GetNextVersion(ContentPage? latest)
    {
        if (latest == null)
        {
            return 1;
        }

        return latest.Version + 1;
    }

    public static void EnsureCanPublish(ContentPage page)
    {
        if (page.IsPublished)
        {
            throw new ConflictException("Ta wersja jest już opublikowana.");
        }
    }
}