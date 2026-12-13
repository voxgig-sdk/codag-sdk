// Typed reference models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels (source of truth: @voxgig/apidef VALID_CANON). Do
// not edit by hand.
//
// These records are documentation/DX reference shapes ONLY. The SDK ops take
// and return the loose object model (Dictionary<string, object?> / object?) at
// runtime, so these types are not wired into the op signatures — use them to
// describe a payload before converting it to a dictionary. Optional (req:false)
// keys are modelled as nullable properties.

namespace CodagSdk.Types;

public record ActionEnvelope
{
    public string action_id { get; init; }
    public string? client_version { get; init; }
    public string? content { get; init; }
    public string decision { get; init; }
    public string? harness { get; init; }
    public string? id { get; init; }
    public string? intent { get; init; }
    public string kind { get; init; }
    public string? model { get; init; }
    public string? provider { get; init; }
    public string? reason { get; init; }
    public string? result { get; init; }
    public string? retrieval_handle { get; init; }
    public List<object?> selectors { get; init; }
    public string? session_id { get; init; }
    public string? task { get; init; }
    public Dictionary<string, object?>? tool { get; init; }
    public Dictionary<string, object?> usage { get; init; }
}

public record ActionEnvelopeCreateData
{
    public string? client_version { get; init; }
    public string? harness { get; init; }
    public string id { get; init; }
    public string? intent { get; init; }
    public string kind { get; init; }
    public string? model { get; init; }
    public string? provider { get; init; }
    public string result { get; init; }
    public string? retrieval_handle { get; init; }
    public string? session_id { get; init; }
    public string? task { get; init; }
    public Dictionary<string, object?> tool { get; init; }
}

public record Breakdown();

public record BreakdownLoadMatch
{
    public long? days { get; init; }
    public string? dimension { get; init; }
}

public record Health();

public record HealthLoadMatch();

public record MetricsBatch
{
    public long accepted { get; init; }
    public List<object?>? events { get; init; }
}

public record MetricsBatchCreateData
{
    public List<object?> events { get; init; }
}

public record ModelPrice
{
    public string as_of { get; init; }
    public string? cache_write_basis { get; init; }
    public double cache_write_usd_per_mtok { get; init; }
    public double cached_input_usd_per_mtok { get; init; }
    public double input_usd_per_mtok { get; init; }
    public string model_pattern { get; init; }
    public double output_usd_per_mtok { get; init; }
    public string? price_valid_through { get; init; }
    public string provider { get; init; }
    public string? source_url { get; init; }
}

public record ModelPriceListMatch
{
    public string? as_of { get; init; }
    public string? cache_write_basis { get; init; }
    public double? cache_write_usd_per_mtok { get; init; }
    public double? cached_input_usd_per_mtok { get; init; }
    public double? input_usd_per_mtok { get; init; }
    public string? model_pattern { get; init; }
    public double? output_usd_per_mtok { get; init; }
    public string? price_valid_through { get; init; }
    public string? provider { get; init; }
    public string? source_url { get; init; }
}

public record Reliability();

public record ReliabilityLoadMatch
{
    public long? days { get; init; }
}

public record Report();

public record ReportLoadMatch();

public record Status();

public record StatusLoadMatch();

public record Timeseries();

public record TimeseriesLoadMatch
{
    public long? days { get; init; }
}

public record UsageSummary
{
    public long avoided_tokens { get; init; }
    public Dictionary<string, object?> by_action { get; init; }
    public long bytes_included { get; init; }
    public long bytes_used { get; init; }
    public Dictionary<string, object?> equivalent_savings_microusd { get; init; }
    public long estimated_provider_spend_microusd { get; init; }
    public long estimated_saved_microusd { get; init; }
    public long observed_tokens { get; init; }
    public string period_end { get; init; }
    public string period_start { get; init; }
    public string plan_tier { get; init; }
}

public record UsageSummaryLoadMatch
{
    public long? avoided_tokens { get; init; }
    public Dictionary<string, object?>? by_action { get; init; }
    public long? bytes_included { get; init; }
    public long? bytes_used { get; init; }
    public Dictionary<string, object?>? equivalent_savings_microusd { get; init; }
    public long? estimated_provider_spend_microusd { get; init; }
    public long? estimated_saved_microusd { get; init; }
    public long? observed_tokens { get; init; }
    public string? period_end { get; init; }
    public string? period_start { get; init; }
    public string? plan_tier { get; init; }
}

public record WorkspacePolicy
{
    public List<object?> enabled_actions { get; init; }
    public string mode { get; init; }
    public string? pinned_client_version { get; init; }
    public bool required_metrics { get; init; }
}

public record WorkspacePolicyLoadMatch
{
    public List<object?>? enabled_actions { get; init; }
    public string? mode { get; init; }
    public string? pinned_client_version { get; init; }
    public bool? required_metrics { get; init; }
}

public record WorkspacePolicyUpdateData
{
    public List<object?>? enabled_actions { get; init; }
    public string? mode { get; init; }
    public string? pinned_client_version { get; init; }
    public bool? required_metrics { get; init; }
}

