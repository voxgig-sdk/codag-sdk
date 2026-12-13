<?php
declare(strict_types=1);

// Typed models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
//
// These are documentation-grade value objects (PHP 8 typed properties),
// registered on the composer classmap autoload. The SDK boundary exchanges
// assoc-arrays; these classes name the shapes for tooling and typed callers.

/** ActionEnvelope entity data model. */
class ActionEnvelope
{
    public string $action_id;
    public ?string $client_version = null;
    public ?string $content = null;
    public string $decision;
    public ?string $harness = null;
    public ?string $id = null;
    public ?string $intent = null;
    public string $kind;
    public ?string $model = null;
    public ?string $provider = null;
    public ?string $reason = null;
    public ?string $result = null;
    public ?string $retrieval_handle = null;
    public array $selectors;
    public ?string $session_id = null;
    public ?string $task = null;
    public ?array $tool = null;
    public array $usage;
}

/** Request payload for ActionEnvelope#create. */
class ActionEnvelopeCreateData
{
    public ?string $client_version = null;
    public ?string $harness = null;
    public string $id;
    public ?string $intent = null;
    public string $kind;
    public ?string $model = null;
    public ?string $provider = null;
    public string $result;
    public ?string $retrieval_handle = null;
    public ?string $session_id = null;
    public ?string $task = null;
    public array $tool;
}

/** Breakdown entity data model. */
class Breakdown
{
}

/** Request payload for Breakdown#load. */
class BreakdownLoadMatch
{
    public ?int $days = null;
    public ?string $dimension = null;
}

/** Health entity data model. */
class Health
{
}

/** Request payload for Health#load. */
class HealthLoadMatch
{
}

/** MetricsBatch entity data model. */
class MetricsBatch
{
    public int $accepted;
    public ?array $events = null;
}

/** Request payload for MetricsBatch#create. */
class MetricsBatchCreateData
{
    public array $events;
}

/** ModelPrice entity data model. */
class ModelPrice
{
    public string $as_of;
    public ?string $cache_write_basis = null;
    public float $cache_write_usd_per_mtok;
    public float $cached_input_usd_per_mtok;
    public float $input_usd_per_mtok;
    public string $model_pattern;
    public float $output_usd_per_mtok;
    public ?string $price_valid_through = null;
    public string $provider;
    public ?string $source_url = null;
}

/** Request payload for ModelPrice#list. */
class ModelPriceListMatch
{
    public ?string $as_of = null;
    public ?string $cache_write_basis = null;
    public ?float $cache_write_usd_per_mtok = null;
    public ?float $cached_input_usd_per_mtok = null;
    public ?float $input_usd_per_mtok = null;
    public ?string $model_pattern = null;
    public ?float $output_usd_per_mtok = null;
    public ?string $price_valid_through = null;
    public ?string $provider = null;
    public ?string $source_url = null;
}

/** Reliability entity data model. */
class Reliability
{
}

/** Request payload for Reliability#load. */
class ReliabilityLoadMatch
{
    public ?int $days = null;
}

/** Report entity data model. */
class Report
{
}

/** Request payload for Report#load. */
class ReportLoadMatch
{
}

/** Status entity data model. */
class Status
{
}

/** Request payload for Status#load. */
class StatusLoadMatch
{
}

/** Timeseries entity data model. */
class Timeseries
{
}

/** Request payload for Timeseries#load. */
class TimeseriesLoadMatch
{
    public ?int $days = null;
}

/** UsageSummary entity data model. */
class UsageSummary
{
    public int $avoided_tokens;
    public array $by_action;
    public int $bytes_included;
    public int $bytes_used;
    public array $equivalent_savings_microusd;
    public int $estimated_provider_spend_microusd;
    public int $estimated_saved_microusd;
    public int $observed_tokens;
    public string $period_end;
    public string $period_start;
    public string $plan_tier;
}

/** Request payload for UsageSummary#load. */
class UsageSummaryLoadMatch
{
    public ?int $avoided_tokens = null;
    public ?array $by_action = null;
    public ?int $bytes_included = null;
    public ?int $bytes_used = null;
    public ?array $equivalent_savings_microusd = null;
    public ?int $estimated_provider_spend_microusd = null;
    public ?int $estimated_saved_microusd = null;
    public ?int $observed_tokens = null;
    public ?string $period_end = null;
    public ?string $period_start = null;
    public ?string $plan_tier = null;
}

/** WorkspacePolicy entity data model. */
class WorkspacePolicy
{
    public array $enabled_actions;
    public string $mode;
    public ?string $pinned_client_version = null;
    public bool $required_metrics;
}

/** Request payload for WorkspacePolicy#load. */
class WorkspacePolicyLoadMatch
{
    public ?array $enabled_actions = null;
    public ?string $mode = null;
    public ?string $pinned_client_version = null;
    public ?bool $required_metrics = null;
}

/** Request payload for WorkspacePolicy#update. */
class WorkspacePolicyUpdateData
{
    public ?array $enabled_actions = null;
    public ?string $mode = null;
    public ?string $pinned_client_version = null;
    public ?bool $required_metrics = null;
}

