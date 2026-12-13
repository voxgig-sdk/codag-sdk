// metrics_batch entity test - basic flow (generated from the API model).

using System.Text;
using System.Text.Json;

using CodagSdk.Feature;
using Voxgig.Struct;
using Xunit;
using Xunit.Abstractions;

namespace CodagSdk.Test;

public class MetricsBatchEntityTest
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const bool LIVE_STRICT = true;

    private readonly ITestOutputHelper _out;

    public MetricsBatchEntityTest(ITestOutputHelper output)
    {
        _out = output;
    }

    [Fact]
    public void Instance()
    {
        var testsdk = CodagSDK.TestSDK(null, null);
        var ent = testsdk.MetricsBatch();
        Assert.NotNull(ent);
    }

    [Fact]
    public void Basic()
    {
        var setup = MetricsBatchBasicSetup(null);
        // Per-op sdk-test-control.json skip - basic test exercises a flow
        // with multiple ops; skipping any op skips the whole flow.
        var _mode = setup.Live ? "live" : "unit";
        foreach (var _op in new[] { "create" })
        {
            var (_shouldSkip, _) = TestRunner.IsControlSkipped(
                "entityOp", "metrics_batch." + _op, _mode);
            if (_shouldSkip)
            {
                return; // skipped via sdk-test-control.json
            }
        }
        if (setup.Live && Environment.GetEnvironmentVariable("VOXGIG_GETONLY_GUARD") == "TRUE")
        {
            Console.WriteLine("LIVE STEP {\"id\":\"metrics_batch.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/metrics/batch\"}");
            Console.WriteLine("skip: Live coverage incomplete: metrics_batch.create.0 excluded (GET-only live run: needs POST /v1/metrics/batch)");
            return;
        }

        var client = setup.Client;

        if (setup.Live)
        {
            TestRunner.LivePace();
        }
        // CREATE
        var metricsBatchRef01Ent = client.MetricsBatch();
        var metricsBatchRef01Data = Helpers.ToMapAny(StructUtils.GetProp(
            StructUtils.GetPath(setup.Data, StructUtils.Jt("new", "metrics_batch")),
            "metrics_batch_ref01"));

        var metricsBatchRef01DataResult = metricsBatchRef01Ent.Create(metricsBatchRef01Data, null);
        metricsBatchRef01Data = Helpers.ToMapAny(metricsBatchRef01DataResult is IEntity metricsBatchRef01DataEntity ? metricsBatchRef01DataEntity.Data() : metricsBatchRef01DataResult);
        Assert.True(metricsBatchRef01Data != null, "expected create result to be a map");

    }

    private static EntityTestSetup MetricsBatchBasicSetup(
        Dictionary<string, object?>? extra)
    {
        TestRunner.LoadEnvLocal();

        var entityDataFile = Path.Combine(TestRunner.TestDir(),
            "..", "..", ".sdk", "test", "entity", "metrics_batch",
            "MetricsBatchTestData.json");

        var entityDataEl = JsonSerializer.Deserialize<JsonElement>(
            File.ReadAllText(entityDataFile));
        var entityData = StructRunner.ConvertElement(entityDataEl)
            as Dictionary<string, object?>
            ?? throw new InvalidOperationException(
                "failed to parse metrics_batch test data");

        var options = new Dictionary<string, object?>
        {
            ["entity"] = entityData["existing"],
        };

        var client = CodagSDK.TestSDK(options, extra);

        // Generate idmap via transform, matching the TS pattern.
        var idmap = StructUtils.Transform(
            new List<object?> { "metrics_batch01", "metrics_batch02", "metrics_batch03" },
            new Dictionary<string, object?>
            {
                ["`$PACK`"] = new List<object?>
                {
                    "",
                    new Dictionary<string, object?>
                    {
                        ["`$KEY`"] = "`$COPY`",
                        ["`$VAL`"] = new List<object?> { "`$FORMAT`", "upper", "`$COPY`" },
                    },
                },
            });

        // Whether *_ENTID supplied the idmap, read before EnvOverride consumes
        // it: without it, the ids a live flow binds are the fixture's synthetic ones.
        var entidEnvRaw = Environment.GetEnvironmentVariable(
            "CODAG_TEST_METRICS_BATCH_ENTID") ?? "";
        var idmapOverridden = entidEnvRaw != "" &&
            entidEnvRaw.Trim().StartsWith("{");

        var env = TestRunner.EnvOverride(new Dictionary<string, object?>
        {
            ["CODAG_TEST_METRICS_BATCH_ENTID"] = idmap,
            ["CODAG_TEST_LIVE"] = "FALSE",
            ["CODAG_TEST_EXPLAIN"] = "FALSE",
            ["CODAG_APIKEY"] = "",
        });

        var idmapResolved = Helpers.ToMapAny(env["CODAG_TEST_METRICS_BATCH_ENTID"])
            ?? Helpers.ToMapAny(idmap)
            ?? new Dictionary<string, object?>();

        if (Equals(env["CODAG_TEST_LIVE"], "TRUE"))
        {
            // 'extra ?? new ...', not a bare 'extra': Merge returns null when
            // the last entry is null, and BasicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK null.
            var extraOpts = extra ?? new Dictionary<string, object?>();
            var mergedOpts = StructUtils.Merge(new List<object?>
            {
                // FIRST, so the generated fields below win: sdk-test-control.json's
                // test.client.options adds to the live client, it does not redirect it.
                TestRunner.LiveClientOptions(),
                new Dictionary<string, object?>
                {
                    ["apikey"] = env["CODAG_APIKEY"],
                },
                extraOpts,
            });
            client = new CodagSDK(Helpers.ToMapAny(mergedOpts));
        }

        var live = Equals(env["CODAG_TEST_LIVE"], "TRUE");
        return new EntityTestSetup
        {
            Client = client,
            Data = entityData,
            Idmap = idmapResolved,
            Env = env,
            Explain = Equals(env["CODAG_TEST_EXPLAIN"], "TRUE"),
            Live = live,
            SyntheticOnly = live && !idmapOverridden,
            Now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
        };
    }
}
