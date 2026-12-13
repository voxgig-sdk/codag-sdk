// workspace_policy entity test - basic flow (generated from the API model).

using System.Text;
using System.Text.Json;

using CodagSdk.Feature;
using Voxgig.Struct;
using Xunit;
using Xunit.Abstractions;

namespace CodagSdk.Test;

public class WorkspacePolicyEntityTest
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const bool LIVE_STRICT = true;

    private readonly ITestOutputHelper _out;

    public WorkspacePolicyEntityTest(ITestOutputHelper output)
    {
        _out = output;
    }

    [Fact]
    public void Instance()
    {
        var testsdk = CodagSDK.TestSDK(null, null);
        var ent = testsdk.WorkspacePolicy();
        Assert.NotNull(ent);
    }

    [Fact]
    public void Basic()
    {
        var setup = WorkspacePolicyBasicSetup(null);
        // Per-op sdk-test-control.json skip - basic test exercises a flow
        // with multiple ops; skipping any op skips the whole flow.
        var _mode = setup.Live ? "live" : "unit";
        foreach (var _op in new[] { "update", "load" })
        {
            var (_shouldSkip, _) = TestRunner.IsControlSkipped(
                "entityOp", "workspace_policy." + _op, _mode);
            if (_shouldSkip)
            {
                return; // skipped via sdk-test-control.json
            }
        }
        if (setup.Live && Environment.GetEnvironmentVariable("VOXGIG_GETONLY_GUARD") == "TRUE")
        {
            Console.WriteLine("LIVE STEP {\"id\":\"workspace_policy.update.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs PUT /v1/workspace/policy\"}");
            BasicGetOnly(setup);
            return;
        }

        var client = setup.Client;

        // Bootstrap entity data from existing test data (no create step in flow).
        var workspacePolicyRef01DataRaw = StructUtils.Items(
            Helpers.ToMapAny(StructUtils.GetPath(setup.Data, "existing.workspace_policy")));
        var workspacePolicyRef01Data = workspacePolicyRef01DataRaw.Count > 0
            ? Helpers.ToMapAny(workspacePolicyRef01DataRaw[0][1])
            : null;

        if (setup.Live)
        {
            TestRunner.LivePace();
        }
        // UPDATE
        var workspacePolicyRef01Ent = client.WorkspacePolicy();
        var workspacePolicyRef01DataUp0Up = new Dictionary<string, object?>
        {
        };

        var workspacePolicyRef01MarkdefUp0Name = "mode";
        var workspacePolicyRef01MarkdefUp0Value = $"Mark01-workspace_policy_ref01_{setup.Now}";
        workspacePolicyRef01DataUp0Up[workspacePolicyRef01MarkdefUp0Name] = workspacePolicyRef01MarkdefUp0Value;

        var workspacePolicyRef01ResdataUp0Result = workspacePolicyRef01Ent.Update(workspacePolicyRef01DataUp0Up, null);
        var workspacePolicyRef01ResdataUp0 = Helpers.ToMapAny(workspacePolicyRef01ResdataUp0Result is IEntity workspacePolicyRef01ResdataUp0Entity ? workspacePolicyRef01ResdataUp0Entity.Data() : workspacePolicyRef01ResdataUp0Result);
        Assert.True(workspacePolicyRef01ResdataUp0 != null, "expected update result to be a map");
        Assert.True(Equals(workspacePolicyRef01ResdataUp0![workspacePolicyRef01MarkdefUp0Name], workspacePolicyRef01MarkdefUp0Value),
            $"expected {workspacePolicyRef01MarkdefUp0Name} to be updated, got {workspacePolicyRef01ResdataUp0[workspacePolicyRef01MarkdefUp0Name]}");

        if (setup.Live)
        {
            TestRunner.LivePace();
        }
        // LOAD
        var workspacePolicyRef01MatchDt0 = new Dictionary<string, object?>();
        var workspacePolicyRef01DataDt0Loaded = workspacePolicyRef01Ent.Load(workspacePolicyRef01MatchDt0, null);
        Assert.True(workspacePolicyRef01DataDt0Loaded != null, "expected load result to be non-null");

    }

    private static void BasicGetOnly(EntityTestSetup setup)
    {
        var client = setup.Client;

        // Bootstrap entity data from existing test data (no create step in flow).
        var workspacePolicyRef01DataRaw = StructUtils.Items(
            Helpers.ToMapAny(StructUtils.GetPath(setup.Data, "existing.workspace_policy")));
        var workspacePolicyRef01Data = workspacePolicyRef01DataRaw.Count > 0
            ? Helpers.ToMapAny(workspacePolicyRef01DataRaw[0][1])
            : null;

        if (setup.Live)
        {
            TestRunner.LivePace();
        }
        // LOAD
        var workspacePolicyRef01Ent = client.WorkspacePolicy();
        var workspacePolicyRef01MatchDt0 = new Dictionary<string, object?>();
        var workspacePolicyRef01DataDt0Loaded = workspacePolicyRef01Ent.Load(workspacePolicyRef01MatchDt0, null);
        Assert.True(workspacePolicyRef01DataDt0Loaded != null, "expected load result to be non-null");

    }

    [Fact]
    public void Validate()
    {
        if (!Fh.HasFeature("validate"))
        {
            Console.WriteLine("skip: feature not present in this SDK: validate");
            return;
        }
        var client = CodagSDK.TestSDK(null,
            new Dictionary<string, object?> { ["feature"] = new Dictionary<string, object?> { ["validate"] = new Dictionary<string, object?> { ["active"] = true } } });
        var err = Assert.ThrowsAny<CodagError>(() => client.WorkspacePolicy().Load(
            new Dictionary<string, object?> { ["mode"] = 1 }, null));
        Assert.Equal("validate_failed", err.Code);
    }

    private static EntityTestSetup WorkspacePolicyBasicSetup(
        Dictionary<string, object?>? extra)
    {
        TestRunner.LoadEnvLocal();

        var entityDataFile = Path.Combine(TestRunner.TestDir(),
            "..", "..", ".sdk", "test", "entity", "workspace_policy",
            "WorkspacePolicyTestData.json");

        var entityDataEl = JsonSerializer.Deserialize<JsonElement>(
            File.ReadAllText(entityDataFile));
        var entityData = StructRunner.ConvertElement(entityDataEl)
            as Dictionary<string, object?>
            ?? throw new InvalidOperationException(
                "failed to parse workspace_policy test data");

        var options = new Dictionary<string, object?>
        {
            ["entity"] = entityData["existing"],
        };

        var client = CodagSDK.TestSDK(options, extra);

        // Generate idmap via transform, matching the TS pattern.
        var idmap = StructUtils.Transform(
            new List<object?> { "workspace_policy01", "workspace_policy02", "workspace_policy03" },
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
            "CODAG_TEST_WORKSPACE_POLICY_ENTID") ?? "";
        var idmapOverridden = entidEnvRaw != "" &&
            entidEnvRaw.Trim().StartsWith("{");

        var env = TestRunner.EnvOverride(new Dictionary<string, object?>
        {
            ["CODAG_TEST_WORKSPACE_POLICY_ENTID"] = idmap,
            ["CODAG_TEST_LIVE"] = "FALSE",
            ["CODAG_TEST_EXPLAIN"] = "FALSE",
            ["CODAG_APIKEY"] = "",
        });

        var idmapResolved = Helpers.ToMapAny(env["CODAG_TEST_WORKSPACE_POLICY_ENTID"])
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
