// action_envelope entity test - basic flow (generated from the API model).

using System.Text;
using System.Text.Json;

using CodagSdk.Feature;
using Voxgig.Struct;
using Xunit;
using Xunit.Abstractions;

namespace CodagSdk.Test;

public class ActionEnvelopeEntityTest
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const bool LIVE_STRICT = true;

    private readonly ITestOutputHelper _out;

    public ActionEnvelopeEntityTest(ITestOutputHelper output)
    {
        _out = output;
    }

    [Fact]
    public void Instance()
    {
        var testsdk = CodagSDK.TestSDK(null, null);
        var ent = testsdk.ActionEnvelope();
        Assert.NotNull(ent);
    }

    [Fact]
    public void Basic()
    {
        var setup = ActionEnvelopeBasicSetup(null);
        // Per-op sdk-test-control.json skip - basic test exercises a flow
        // with multiple ops; skipping any op skips the whole flow.
        var _mode = setup.Live ? "live" : "unit";
        foreach (var _op in new[] { "create" })
        {
            var (_shouldSkip, _) = TestRunner.IsControlSkipped(
                "entityOp", "action_envelope." + _op, _mode);
            if (_shouldSkip)
            {
                return; // skipped via sdk-test-control.json
            }
        }
        if (setup.Live && Environment.GetEnvironmentVariable("VOXGIG_GETONLY_GUARD") == "TRUE")
        {
            Console.WriteLine("LIVE STEP {\"id\":\"action_envelope.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/actions/reduce\"}");
            Console.WriteLine("skip: Live coverage incomplete: action_envelope.create.0 excluded (GET-only live run: needs POST /v1/actions/reduce)");
            return;
        }

        var client = setup.Client;

        if (setup.Live)
        {
            TestRunner.LivePace();
        }
        // CREATE
        var actionEnvelopeRef01Ent = client.ActionEnvelope();
        var actionEnvelopeRef01Data = Helpers.ToMapAny(StructUtils.GetProp(
            StructUtils.GetPath(setup.Data, StructUtils.Jt("new", "action_envelope")),
            "action_envelope_ref01"));

        var actionEnvelopeRef01DataResult = actionEnvelopeRef01Ent.Create(actionEnvelopeRef01Data, null);
        actionEnvelopeRef01Data = Helpers.ToMapAny(actionEnvelopeRef01DataResult is IEntity actionEnvelopeRef01DataEntity ? actionEnvelopeRef01DataEntity.Data() : actionEnvelopeRef01DataResult);
        Assert.True(actionEnvelopeRef01Data != null, "expected create result to be a map");
        Assert.True(actionEnvelopeRef01Data!["id"] != null, "expected created entity to have an id");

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
        var err = Assert.ThrowsAny<CodagError>(() => client.ActionEnvelope().Create(
            new Dictionary<string, object?> { ["client_version"] = 1, ["id"] = "x", ["kind"] = "x", ["result"] = "x", ["tool"] = "x" }, null));
        Assert.Equal("validate_failed", err.Code);
    }

    private static EntityTestSetup ActionEnvelopeBasicSetup(
        Dictionary<string, object?>? extra)
    {
        TestRunner.LoadEnvLocal();

        var entityDataFile = Path.Combine(TestRunner.TestDir(),
            "..", "..", ".sdk", "test", "entity", "action_envelope",
            "ActionEnvelopeTestData.json");

        var entityDataEl = JsonSerializer.Deserialize<JsonElement>(
            File.ReadAllText(entityDataFile));
        var entityData = StructRunner.ConvertElement(entityDataEl)
            as Dictionary<string, object?>
            ?? throw new InvalidOperationException(
                "failed to parse action_envelope test data");

        var options = new Dictionary<string, object?>
        {
            ["entity"] = entityData["existing"],
        };

        var client = CodagSDK.TestSDK(options, extra);

        // Generate idmap via transform, matching the TS pattern.
        var idmap = StructUtils.Transform(
            new List<object?> { "action_envelope01", "action_envelope02", "action_envelope03" },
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
            "CODAG_TEST_ACTION_ENVELOPE_ENTID") ?? "";
        var idmapOverridden = entidEnvRaw != "" &&
            entidEnvRaw.Trim().StartsWith("{");

        var env = TestRunner.EnvOverride(new Dictionary<string, object?>
        {
            ["CODAG_TEST_ACTION_ENVELOPE_ENTID"] = idmap,
            ["CODAG_TEST_LIVE"] = "FALSE",
            ["CODAG_TEST_EXPLAIN"] = "FALSE",
            ["CODAG_APIKEY"] = "",
        });

        var idmapResolved = Helpers.ToMapAny(env["CODAG_TEST_ACTION_ENVELOPE_ENTID"])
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
