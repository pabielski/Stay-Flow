using StayFlow.Data.Entities;
using StayFlow.Services.Common.Exceptions;
using StayFlow.Services.Features.Content;

namespace StayFlow.Services.Tests.Content;

public class ContentPageRulesTests
{
    private static ContentPage CreatePage(int version, bool isPublished)
    {
        return new ContentPage { Version = version, IsPublished = isPublished };
    }

    [Fact]
    public void GetNextVersion_NoPageYet_ReturnsOne()
    {
        Assert.Equal(1, ContentPageRules.GetNextVersion(null));
    }

    [Fact]
    public void GetNextVersion_LatestIsThree_ReturnsFour()
    {
        Assert.Equal(4, ContentPageRules.GetNextVersion(CreatePage(3, isPublished: true)));
    }


    [Fact]
    public void EnsureCanPublish_Draft_DoesNotThrow()
    {
        ContentPageRules.EnsureCanPublish(CreatePage(2, isPublished: false));
    }

    [Fact]
    public void EnsureCanPublish_AlreadyPublished_ThrowsConflict()
    {
        Assert.Throws<ConflictException>(() =>
            ContentPageRules.EnsureCanPublish(CreatePage(1, isPublished: true)));
    }
}