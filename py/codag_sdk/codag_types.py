# Typed models for the Codag SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
# params (op.<name>.points[].g.params[]). Field/param types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Do not edit by hand.
#
# These are TypedDicts, not dataclasses: the SDK ops return/accept plain dicts
# at runtime, and a TypedDict IS a dict shape, so the types match the runtime.
# Optional (req:false) keys are modelled as TypedDict key-optionality
# (total=False), split into a required base + total=False subclass when a type
# has both required and optional keys.

from __future__ import annotations

from typing import TypedDict, Any


class ActionEnvelopeRequired(TypedDict):
    action_id: str
    decision: str
    kind: str
    selectors: list
    usage: dict


class ActionEnvelope(ActionEnvelopeRequired, total=False):
    client_version: str
    content: str
    harness: str
    id: str
    intent: str
    model: str
    provider: str
    reason: str
    result: str
    retrieval_handle: str
    session_id: str
    task: str
    tool: dict


class ActionEnvelopeCreateDataRequired(TypedDict):
    id: str
    kind: str
    result: str
    tool: dict


class ActionEnvelopeCreateData(ActionEnvelopeCreateDataRequired, total=False):
    client_version: str
    harness: str
    intent: str
    model: str
    provider: str
    retrieval_handle: str
    session_id: str
    task: str


class Breakdown(TypedDict):
    pass


class BreakdownLoadMatch(TypedDict, total=False):
    days: int
    dimension: str


class Health(TypedDict):
    pass


class HealthLoadMatch(TypedDict):
    pass


class MetricsBatchRequired(TypedDict):
    accepted: int


class MetricsBatch(MetricsBatchRequired, total=False):
    events: list


class MetricsBatchCreateData(TypedDict):
    events: list


class ModelPriceRequired(TypedDict):
    as_of: str
    cache_write_usd_per_mtok: float
    cached_input_usd_per_mtok: float
    input_usd_per_mtok: float
    model_pattern: str
    output_usd_per_mtok: float
    provider: str


class ModelPrice(ModelPriceRequired, total=False):
    cache_write_basis: str
    price_valid_through: str
    source_url: str


class ModelPriceListMatch(TypedDict, total=False):
    as_of: str
    cache_write_basis: str
    cache_write_usd_per_mtok: float
    cached_input_usd_per_mtok: float
    input_usd_per_mtok: float
    model_pattern: str
    output_usd_per_mtok: float
    price_valid_through: str
    provider: str
    source_url: str


class Reliability(TypedDict):
    pass


class ReliabilityLoadMatch(TypedDict, total=False):
    days: int


class Report(TypedDict):
    pass


class ReportLoadMatch(TypedDict):
    pass


class Status(TypedDict):
    pass


class StatusLoadMatch(TypedDict):
    pass


class Timeseries(TypedDict):
    pass


class TimeseriesLoadMatch(TypedDict, total=False):
    days: int


class UsageSummary(TypedDict):
    avoided_tokens: int
    by_action: dict
    bytes_included: int
    bytes_used: int
    equivalent_savings_microusd: dict
    estimated_provider_spend_microusd: int
    estimated_saved_microusd: int
    observed_tokens: int
    period_end: str
    period_start: str
    plan_tier: str


class UsageSummaryLoadMatch(TypedDict, total=False):
    avoided_tokens: int
    by_action: dict
    bytes_included: int
    bytes_used: int
    equivalent_savings_microusd: dict
    estimated_provider_spend_microusd: int
    estimated_saved_microusd: int
    observed_tokens: int
    period_end: str
    period_start: str
    plan_tier: str


class WorkspacePolicyRequired(TypedDict):
    enabled_actions: list
    mode: str
    required_metrics: bool


class WorkspacePolicy(WorkspacePolicyRequired, total=False):
    pinned_client_version: str


class WorkspacePolicyLoadMatch(TypedDict, total=False):
    enabled_actions: list
    mode: str
    pinned_client_version: str
    required_metrics: bool


class WorkspacePolicyUpdateData(TypedDict, total=False):
    enabled_actions: list
    mode: str
    pinned_client_version: str
    required_metrics: bool
