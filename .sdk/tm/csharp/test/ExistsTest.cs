// Codag SDK exists test.

using Xunit;

using CodagSdk;

namespace CodagSdk.Test;

public class ExistsTest
{
    [Fact]
    public void TestMode()
    {
        var testsdk = CodagSDK.TestSDK(null, null);
        Assert.NotNull(testsdk);
    }
}
