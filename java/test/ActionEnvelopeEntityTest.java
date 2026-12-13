package voxgig.codagsdk.sdktest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.Test;

import voxgig.codagsdk.core.Config;
import voxgig.codagsdk.core.Context;
import voxgig.codagsdk.core.Helpers;
import voxgig.codagsdk.core.SdkEntity;
import voxgig.codagsdk.core.SdkError;
import voxgig.codagsdk.core.CodagSDK;
import voxgig.codagsdk.feature.BaseFeature;
import voxgig.codagsdk.utility.Json;
import voxgig.codagsdk.utility.struct.Struct;

@SuppressWarnings({"unchecked", "unused"})
public class ActionEnvelopeEntityTest {

  // main.kit.test.live.strict is true (the default is true): a live
  // request that fails, or a live test missing an input it needs,
  // fails the test.
  // An account with no record for a test to read skips it either way.
  static final boolean LIVE_STRICT = true;

  @Test
  public void instance() {
    CodagSDK testsdk = CodagSDK.testSDK();
    SdkEntity ent = testsdk.actionEnvelope(null);
    assertNotNull(ent, "expected non-null action_envelope entity");
  }

  @Test
  public void basic() {
    RunnerSupport.EntityTestSetup setup = actionEnvelopeBasicSetup(null);
    // Per-op sdk-test-control.json skip — basic test exercises a flow
    // with multiple ops; skipping any op skips the whole flow.
    String mode = setup.live ? "live" : "unit";
    for (String op : new String[] { "create" }) {
      String reason = RunnerSupport.skipReason("entityOp", "action_envelope." + op, mode);
      Assumptions.assumeTrue(reason == null,
          reason == null || "".equals(reason)
              ? "skipped via sdk-test-control.json" : reason);
    }
    if (setup.live && "TRUE".equals(System.getenv("VOXGIG_GETONLY_GUARD"))) {
      System.out.println("LIVE STEP {\"id\":\"action_envelope.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /v1/actions/reduce\"}");
      Assumptions.abort("Live coverage incomplete: action_envelope.create.0 excluded (GET-only live run: needs POST /v1/actions/reduce)");
      return;
    }

    CodagSDK client = setup.client;

    if (setup.live) {
      RunnerSupport.livePace();
    }
    // CREATE
    SdkEntity actionEnvelopeRef01Ent = client.actionEnvelope(null);
    Map<String, Object> actionEnvelopeRef01Data = Helpers.toMapAny(Struct.getprop(
        Struct.getpath(setup.data, "new.action_envelope"), "action_envelope_ref01"));

    Object actionEnvelopeRef01DataResult = actionEnvelopeRef01Ent.create(actionEnvelopeRef01Data, null);
    actionEnvelopeRef01Data = Helpers.toMapAny(actionEnvelopeRef01DataResult instanceof SdkEntity ? ((SdkEntity) actionEnvelopeRef01DataResult).data() : actionEnvelopeRef01DataResult);
    assertNotNull(actionEnvelopeRef01Data, "expected create result to be a map");
    assertNotNull(actionEnvelopeRef01Data.get("id"), "expected created entity to have an id");

  }

  static boolean hasFeature(String name) {
    Map<String, Object> fm = Helpers.toMapAny(Config.makeConfig().get("feature"));
    return fm != null && fm.get(name) != null;
  }

  @Test
  public void validate() {
    Assumptions.assumeTrue(hasFeature("validate"), "feature not present in this SDK: validate");
    CodagSDK client = CodagSDK.testSDK(null, RunnerSupport.atPath(
        Struct.jm("feature", Struct.jm("validate", Struct.jm("active", true)))));
    SdkError err = assertThrows(SdkError.class, () ->
        client.actionEnvelope(null).create(Struct.jm("client_version", 1, "id", "x", "kind", "x", "result", "x", "tool", "x"), null));
    assertEquals("validate_failed", err.code);
  }

  static RunnerSupport.EntityTestSetup actionEnvelopeBasicSetup(Map<String, Object> extra) {
    RunnerSupport.loadEnvLocal();

    Map<String, Object> entityData;
    try {
      String entityDataSource = Files.readString(Path.of(
          "..", ".sdk", "test", "entity", "action_envelope", "ActionEnvelopeTestData.json"));
      entityData = Helpers.toMapAny(Json.parse(entityDataSource));
    }
    catch (Exception e) {
      throw new AssertionError("failed to read action_envelope test data: " + e.getMessage(), e);
    }

    Map<String, Object> options = new LinkedHashMap<>();
    options.put("entity", entityData.get("existing"));

    CodagSDK client = CodagSDK.testSDK(options, RunnerSupport.atPath(extra));

    // Generate idmap via transform, matching TS pattern.
    List<Object> idnames = new ArrayList<>();
    idnames.add("action_envelope01");
    idnames.add("action_envelope02");
    idnames.add("action_envelope03");
    Object idmap = Struct.transform(idnames, Json.parse(
        "{\"`$PACK`\": [\"\", {"
        + "\"`$KEY`\": \"`$COPY`\","
        + "\"`$VAL`\": [\"`$FORMAT`\", \"upper\", \"`$COPY`\"]"
        + "}]}"));

    // Whether *_ENTID supplied the idmap, read before envOverride consumes
    // it: without it, the ids a live flow binds are the fixture's synthetic ones.
    String entidEnvRaw = RunnerSupport.getenv("CODAG_TEST_ACTION_ENVELOPE_ENTID");
    boolean idmapOverridden = entidEnvRaw != null
        && entidEnvRaw.trim().startsWith("{");

    Map<String, Object> envm = new LinkedHashMap<>();
    envm.put("CODAG_TEST_ACTION_ENVELOPE_ENTID", idmap);
    envm.put("CODAG_TEST_LIVE", "FALSE");
    envm.put("CODAG_TEST_EXPLAIN", "FALSE");
    envm.put("CODAG_APIKEY", "");
    Map<String, Object> env = RunnerSupport.envOverride(envm);

    Map<String, Object> idmapResolved = Helpers.toMapAny(env.get("CODAG_TEST_ACTION_ENVELOPE_ENTID"));
    if (idmapResolved == null) {
      idmapResolved = Helpers.toMapAny(idmap);
    }

    boolean live = "TRUE".equals(env.get("CODAG_TEST_LIVE"));
    if (live) {
      // sdk-test-control.json's test.client.options seeds the live
      // client; the generated fields below overwrite anything they name.
      Map<String, Object> liveOpts =
          new LinkedHashMap<>(RunnerSupport.liveClientOptions());
      liveOpts.put("apikey", env.get("CODAG_APIKEY"));
      // An empty map, not a null one: merge answers null when its last
      // entry is null, and basicSetup is normally called with no extras -
      // so a bare null silently discarded the apikey and server values
      // above.
      Map<String, Object> extraOpts =
          extra == null ? new LinkedHashMap<>() : extra;
      Object mergedOpts = Struct.merge(Struct.jt(liveOpts, extraOpts));
      client = new CodagSDK(RunnerSupport.atPath(Helpers.toMapAny(mergedOpts)));
    }

    RunnerSupport.EntityTestSetup setup = new RunnerSupport.EntityTestSetup();
    setup.client = client;
    setup.data = entityData;
    setup.idmap = idmapResolved;
    setup.env = env;
    setup.explain = "TRUE".equals(env.get("CODAG_TEST_EXPLAIN"));
    setup.live = live;
    setup.syntheticOnly = live && !idmapOverridden;
    setup.now = System.currentTimeMillis();
    return setup;
  }
}
