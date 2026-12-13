package voxgig.codagsdk.core;

import java.util.Map;

/**
 * Codag SDK client. All transport and pipeline behaviour lives in
 * the SdkClient base (core/SdkClient.java); this class binds the
 * API-specific entity accessors and the test-mode constructor.
 */
public class CodagSDK extends SdkClient {

  public CodagSDK() {
    this(null);
  }

  public CodagSDK(Map<String, Object> options) {
    super(options);
  }


  /**
   * Returns a action_envelope entity bound to this client.
   * Idiomatic usage: client.actionEnvelope(null).list(null, null) or
   * client.actionEnvelope(null).load(Map.of("id", ...), null).
   */
  public SdkEntity actionEnvelope(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.ActionEnvelopeEntity(this, entopts);
  }

  /**
   * Returns a breakdown entity bound to this client.
   * Idiomatic usage: client.breakdown(null).list(null, null) or
   * client.breakdown(null).load(Map.of("id", ...), null).
   */
  public SdkEntity breakdown(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.BreakdownEntity(this, entopts);
  }

  /**
   * Returns a health entity bound to this client.
   * Idiomatic usage: client.health(null).list(null, null) or
   * client.health(null).load(Map.of("id", ...), null).
   */
  public SdkEntity health(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.HealthEntity(this, entopts);
  }

  /**
   * Returns a metrics_batch entity bound to this client.
   * Idiomatic usage: client.metricsBatch(null).list(null, null) or
   * client.metricsBatch(null).load(Map.of("id", ...), null).
   */
  public SdkEntity metricsBatch(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.MetricsBatchEntity(this, entopts);
  }

  /**
   * Returns a model_price entity bound to this client.
   * Idiomatic usage: client.modelPrice(null).list(null, null) or
   * client.modelPrice(null).load(Map.of("id", ...), null).
   */
  public SdkEntity modelPrice(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.ModelPriceEntity(this, entopts);
  }

  /**
   * Returns a reliability entity bound to this client.
   * Idiomatic usage: client.reliability(null).list(null, null) or
   * client.reliability(null).load(Map.of("id", ...), null).
   */
  public SdkEntity reliability(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.ReliabilityEntity(this, entopts);
  }

  /**
   * Returns a report entity bound to this client.
   * Idiomatic usage: client.report(null).list(null, null) or
   * client.report(null).load(Map.of("id", ...), null).
   */
  public SdkEntity report(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.ReportEntity(this, entopts);
  }

  /**
   * Returns a status entity bound to this client.
   * Idiomatic usage: client.status(null).list(null, null) or
   * client.status(null).load(Map.of("id", ...), null).
   */
  public SdkEntity status(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.StatusEntity(this, entopts);
  }

  /**
   * Returns a timeseries entity bound to this client.
   * Idiomatic usage: client.timeseries(null).list(null, null) or
   * client.timeseries(null).load(Map.of("id", ...), null).
   */
  public SdkEntity timeseries(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.TimeseriesEntity(this, entopts);
  }

  /**
   * Returns a usage_summary entity bound to this client.
   * Idiomatic usage: client.usageSummary(null).list(null, null) or
   * client.usageSummary(null).load(Map.of("id", ...), null).
   */
  public SdkEntity usageSummary(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.UsageSummaryEntity(this, entopts);
  }

  /**
   * Returns a workspace_policy entity bound to this client.
   * Idiomatic usage: client.workspacePolicy(null).list(null, null) or
   * client.workspacePolicy(null).load(Map.of("id", ...), null).
   */
  public SdkEntity workspacePolicy(Map<String, Object> entopts) {
    return new voxgig.codagsdk.entity.WorkspacePolicyEntity(this, entopts);
  }


  // testSDK builds a client in test mode: the test feature is activated,
  // installing the in-memory mock transport (no network activity).
  public static CodagSDK testSDK() {
    return testSDK(null, null);
  }

  public static CodagSDK testSDK(
      Map<String, Object> testopts, Map<String, Object> sdkopts) {
    CodagSDK sdk = new CodagSDK(SdkClient.testOptions(testopts, sdkopts));
    sdk.mode = "test";
    return sdk;
  }
}
