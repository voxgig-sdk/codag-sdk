package voxgig.codagsdk.core;

// Typed reference models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels (source of truth: @voxgig/apidef VALID_CANON). Do
// not edit by hand.
//
// These records are documentation/DX reference shapes ONLY. The SDK ops take
// and return the loose object model (Map<String, Object> / Object) at runtime,
// so these types are not wired into the op signatures — use them to describe a
// payload before converting it to a map. Every component is a boxed (nullable)
// type, so an optional (req:false) key needs no distinct rendering.

import java.util.List;
import java.util.Map;

public final class CodagTypes {

  private CodagTypes() {}

  public record ActionEnvelope(String action_id, String client_version, String content, String decision, String harness, String id, String intent, String kind, String model, String provider, String reason, String result, String retrieval_handle, List<Object> selectors, String session_id, String task, Map<String, Object> tool, Map<String, Object> usage) {}

  public record ActionEnvelopeCreateData(String client_version, String harness, String id, String intent, String kind, String model, String provider, String result, String retrieval_handle, String session_id, String task, Map<String, Object> tool) {}

  public record Breakdown() {}

  public record BreakdownLoadMatch(Long days, String dimension) {}

  public record Health() {}

  public record HealthLoadMatch() {}

  public record MetricsBatch(Long accepted, List<Object> events) {}

  public record MetricsBatchCreateData(List<Object> events) {}

  public record ModelPrice(String as_of, String cache_write_basis, Double cache_write_usd_per_mtok, Double cached_input_usd_per_mtok, Double input_usd_per_mtok, String model_pattern, Double output_usd_per_mtok, String price_valid_through, String provider, String source_url) {}

  public record ModelPriceListMatch(String as_of, String cache_write_basis, Double cache_write_usd_per_mtok, Double cached_input_usd_per_mtok, Double input_usd_per_mtok, String model_pattern, Double output_usd_per_mtok, String price_valid_through, String provider, String source_url) {}

  public record Reliability() {}

  public record ReliabilityLoadMatch(Long days) {}

  public record Report() {}

  public record ReportLoadMatch() {}

  public record Status() {}

  public record StatusLoadMatch() {}

  public record Timeseries() {}

  public record TimeseriesLoadMatch(Long days) {}

  public record UsageSummary(Long avoided_tokens, Map<String, Object> by_action, Long bytes_included, Long bytes_used, Map<String, Object> equivalent_savings_microusd, Long estimated_provider_spend_microusd, Long estimated_saved_microusd, Long observed_tokens, String period_end, String period_start, String plan_tier) {}

  public record UsageSummaryLoadMatch(Long avoided_tokens, Map<String, Object> by_action, Long bytes_included, Long bytes_used, Map<String, Object> equivalent_savings_microusd, Long estimated_provider_spend_microusd, Long estimated_saved_microusd, Long observed_tokens, String period_end, String period_start, String plan_tier) {}

  public record WorkspacePolicy(List<Object> enabled_actions, String mode, String pinned_client_version, Boolean required_metrics) {}

  public record WorkspacePolicyLoadMatch(List<Object> enabled_actions, String mode, String pinned_client_version, Boolean required_metrics) {}

  public record WorkspacePolicyUpdateData(List<Object> enabled_actions, String mode, String pinned_client_version, Boolean required_metrics) {}

}
