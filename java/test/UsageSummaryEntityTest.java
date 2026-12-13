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
public class UsageSummaryEntityTest {

  // main.kit.test.live.strict is true (the default is true): a live
  // request that fails, or a live test missing an input it needs,
  // fails the test.
  // An account with no record for a test to read skips it either way.
  static final boolean LIVE_STRICT = true;

  @Test
  public void instance() {
    CodagSDK testsdk = CodagSDK.testSDK();
    SdkEntity ent = testsdk.usageSummary(null);
    assertNotNull(ent, "expected non-null usage_summary entity");
  }

  @Test
  public void basic() {
    RunnerSupport.EntityTestSetup setup = usageSummaryBasicSetup(null);
    // Per-op sdk-test-control.json skip — basic test exercises a flow
    // with multiple ops; skipping any op skips the whole flow.
    String mode = setup.live ? "live" : "unit";
    for (String op : new String[] { "load" }) {
      String reason = RunnerSupport.skipReason("entityOp", "usage_summary." + op, mode);
      Assumptions.assumeTrue(reason == null,
          reason == null || "".equals(reason)
              ? "skipped via sdk-test-control.json" : reason);
    }
    CodagSDK client = setup.client;

    // Bootstrap entity data from existing test data (no create step in flow).
    List<List<Object>> usageSummaryRef01DataRaw = Struct.items(Helpers.toMapAny(
        Struct.getpath(setup.data, "existing.usage_summary")));
    Map<String, Object> usageSummaryRef01Data = usageSummaryRef01DataRaw.isEmpty()
        ? null : Helpers.toMapAny(usageSummaryRef01DataRaw.get(0).get(1));

    if (setup.live) {
      RunnerSupport.livePace();
    }
    // LOAD
    SdkEntity usageSummaryRef01Ent = client.usageSummary(null);
    Map<String, Object> usageSummaryRef01MatchDt0 = new LinkedHashMap<>();
    Object usageSummaryRef01DataDt0Loaded = usageSummaryRef01Ent.load(usageSummaryRef01MatchDt0, null);
    assertNotNull(usageSummaryRef01DataDt0Loaded, "expected load result to be non-null");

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
        client.usageSummary(null).load(Struct.jm("avoided_tokens", "x"), null));
    assertEquals("validate_failed", err.code);
  }

  static RunnerSupport.EntityTestSetup usageSummaryBasicSetup(Map<String, Object> extra) {
    RunnerSupport.loadEnvLocal();

    Map<String, Object> entityData;
    try {
      String entityDataSource = Files.readString(Path.of(
          "..", ".sdk", "test", "entity", "usage_summary", "UsageSummaryTestData.json"));
      entityData = Helpers.toMapAny(Json.parse(entityDataSource));
    }
    catch (Exception e) {
      throw new AssertionError("failed to read usage_summary test data: " + e.getMessage(), e);
    }

    Map<String, Object> options = new LinkedHashMap<>();
    options.put("entity", entityData.get("existing"));

    CodagSDK client = CodagSDK.testSDK(options, RunnerSupport.atPath(extra));

    // Generate idmap via transform, matching TS pattern.
    List<Object> idnames = new ArrayList<>();
    idnames.add("usage_summary01");
    idnames.add("usage_summary02");
    idnames.add("usage_summary03");
    Object idmap = Struct.transform(idnames, Json.parse(
        "{\"`$PACK`\": [\"\", {"
        + "\"`$KEY`\": \"`$COPY`\","
        + "\"`$VAL`\": [\"`$FORMAT`\", \"upper\", \"`$COPY`\"]"
        + "}]}"));

    // Whether *_ENTID supplied the idmap, read before envOverride consumes
    // it: without it, the ids a live flow binds are the fixture's synthetic ones.
    String entidEnvRaw = RunnerSupport.getenv("CODAG_TEST_USAGE_SUMMARY_ENTID");
    boolean idmapOverridden = entidEnvRaw != null
        && entidEnvRaw.trim().startsWith("{");

    Map<String, Object> envm = new LinkedHashMap<>();
    envm.put("CODAG_TEST_USAGE_SUMMARY_ENTID", idmap);
    envm.put("CODAG_TEST_LIVE", "FALSE");
    envm.put("CODAG_TEST_EXPLAIN", "FALSE");
    envm.put("CODAG_APIKEY", "");
    Map<String, Object> env = RunnerSupport.envOverride(envm);

    Map<String, Object> idmapResolved = Helpers.toMapAny(env.get("CODAG_TEST_USAGE_SUMMARY_ENTID"));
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
