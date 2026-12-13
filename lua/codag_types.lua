-- Typed models for the Codag SDK (LuaLS annotations).
--
-- GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
-- params (op.<name>.points[].g.params[]). Field/param types come from the
-- canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
-- @voxgig/apidef VALID_CANON). Annotations only — no runtime effect. Do not
-- edit by hand.

---@class ActionEnvelope
---@field action_id string
---@field client_version? string
---@field content? string
---@field decision string
---@field harness? string
---@field id? string
---@field intent? string
---@field kind string
---@field model? string
---@field provider? string
---@field reason? string
---@field result? string
---@field retrieval_handle? string
---@field selectors table
---@field session_id? string
---@field task? string
---@field tool? table
---@field usage table

---@class ActionEnvelopeCreateData
---@field client_version? string
---@field harness? string
---@field id string
---@field intent? string
---@field kind string
---@field model? string
---@field provider? string
---@field result string
---@field retrieval_handle? string
---@field session_id? string
---@field task? string
---@field tool table

---@class Breakdown

---@class BreakdownLoadMatch
---@field days? number
---@field dimension? string

---@class Health

---@class HealthLoadMatch

---@class MetricsBatch
---@field accepted number
---@field events? table

---@class MetricsBatchCreateData
---@field events table

---@class ModelPrice
---@field as_of string
---@field cache_write_basis? string
---@field cache_write_usd_per_mtok number
---@field cached_input_usd_per_mtok number
---@field input_usd_per_mtok number
---@field model_pattern string
---@field output_usd_per_mtok number
---@field price_valid_through? string
---@field provider string
---@field source_url? string

---@class ModelPriceListMatch
---@field as_of? string
---@field cache_write_basis? string
---@field cache_write_usd_per_mtok? number
---@field cached_input_usd_per_mtok? number
---@field input_usd_per_mtok? number
---@field model_pattern? string
---@field output_usd_per_mtok? number
---@field price_valid_through? string
---@field provider? string
---@field source_url? string

---@class Reliability

---@class ReliabilityLoadMatch
---@field days? number

---@class Report

---@class ReportLoadMatch

---@class Status

---@class StatusLoadMatch

---@class Timeseries

---@class TimeseriesLoadMatch
---@field days? number

---@class UsageSummary
---@field avoided_tokens number
---@field by_action table
---@field bytes_included number
---@field bytes_used number
---@field equivalent_savings_microusd table
---@field estimated_provider_spend_microusd number
---@field estimated_saved_microusd number
---@field observed_tokens number
---@field period_end string
---@field period_start string
---@field plan_tier string

---@class UsageSummaryLoadMatch
---@field avoided_tokens? number
---@field by_action? table
---@field bytes_included? number
---@field bytes_used? number
---@field equivalent_savings_microusd? table
---@field estimated_provider_spend_microusd? number
---@field estimated_saved_microusd? number
---@field observed_tokens? number
---@field period_end? string
---@field period_start? string
---@field plan_tier? string

---@class WorkspacePolicy
---@field enabled_actions table
---@field mode string
---@field pinned_client_version? string
---@field required_metrics boolean

---@class WorkspacePolicyLoadMatch
---@field enabled_actions? table
---@field mode? string
---@field pinned_client_version? string
---@field required_metrics? boolean

---@class WorkspacePolicyUpdateData
---@field enabled_actions? table
---@field mode? string
---@field pinned_client_version? string
---@field required_metrics? boolean

local M = {}

return M
