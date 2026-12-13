// Typed models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.

export interface ActionEnvelope {
  action_id: string
  client_version?: string
  content?: string
  decision: string
  harness?: string
  id?: string
  intent?: string
  kind: string
  model?: string
  provider?: string
  reason?: string
  result?: string
  retrieval_handle?: string
  selectors: any[]
  session_id?: string
  task?: string
  tool?: Record<string, any>
  usage: Record<string, any>
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ActionEnvelopeMatch {
  action_id?: string
  client_version?: string
  content?: string
  decision?: string
  harness?: string
  id?: string
  intent?: string
  kind?: string
  model?: string
  provider?: string
  reason?: string
  result?: string
  retrieval_handle?: string
  selectors?: any[]
  session_id?: string
  task?: string
  tool?: Record<string, any>
  usage?: Record<string, any>
}

export interface ActionEnvelopeCreateData {
  client_version?: string
  harness?: string
  id: string
  intent?: string
  kind: string
  model?: string
  provider?: string
  result: string
  retrieval_handle?: string
  session_id?: string
  task?: string
  tool: Record<string, any>
}

export interface Breakdown {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface BreakdownMatch {
}

export interface BreakdownLoadMatch {
  days?: number
  dimension?: string
}

export interface Health {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface HealthMatch {
}

export interface HealthLoadMatch {
}

export interface MetricsBatch {
  accepted: number
  events?: any[]
}

// What match() holds: a field of the record or a path parameter of a route.
export interface MetricsBatchMatch {
  accepted?: number
  events?: any[]
}

export interface MetricsBatchCreateData {
  events: any[]
}

export interface ModelPrice {
  as_of: string
  cache_write_basis?: string
  cache_write_usd_per_mtok: number
  cached_input_usd_per_mtok: number
  input_usd_per_mtok: number
  model_pattern: string
  output_usd_per_mtok: number
  price_valid_through?: string
  provider: string
  source_url?: string
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ModelPriceMatch {
  as_of?: string
  cache_write_basis?: string
  cache_write_usd_per_mtok?: number
  cached_input_usd_per_mtok?: number
  input_usd_per_mtok?: number
  model_pattern?: string
  output_usd_per_mtok?: number
  price_valid_through?: string
  provider?: string
  source_url?: string
}

export interface ModelPriceListMatch {
  as_of?: string
  cache_write_basis?: string
  cache_write_usd_per_mtok?: number
  cached_input_usd_per_mtok?: number
  input_usd_per_mtok?: number
  model_pattern?: string
  output_usd_per_mtok?: number
  price_valid_through?: string
  provider?: string
  source_url?: string
}

export interface Reliability {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ReliabilityMatch {
}

export interface ReliabilityLoadMatch {
  days?: number
}

export interface Report {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ReportMatch {
}

export interface ReportLoadMatch {
}

export interface Status {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface StatusMatch {
}

export interface StatusLoadMatch {
}

export interface Timeseries {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface TimeseriesMatch {
}

export interface TimeseriesLoadMatch {
  days?: number
}

export interface UsageSummary {
  avoided_tokens: number
  by_action: Record<string, any>
  bytes_included: number
  bytes_used: number
  equivalent_savings_microusd: Record<string, any>
  estimated_provider_spend_microusd: number
  estimated_saved_microusd: number
  observed_tokens: number
  period_end: string
  period_start: string
  plan_tier: string
}

// What match() holds: a field of the record or a path parameter of a route.
export interface UsageSummaryMatch {
  avoided_tokens?: number
  by_action?: Record<string, any>
  bytes_included?: number
  bytes_used?: number
  equivalent_savings_microusd?: Record<string, any>
  estimated_provider_spend_microusd?: number
  estimated_saved_microusd?: number
  observed_tokens?: number
  period_end?: string
  period_start?: string
  plan_tier?: string
}

export interface UsageSummaryLoadMatch {
  avoided_tokens?: number
  by_action?: Record<string, any>
  bytes_included?: number
  bytes_used?: number
  equivalent_savings_microusd?: Record<string, any>
  estimated_provider_spend_microusd?: number
  estimated_saved_microusd?: number
  observed_tokens?: number
  period_end?: string
  period_start?: string
  plan_tier?: string
}

export interface WorkspacePolicy {
  enabled_actions: any[]
  mode: string
  pinned_client_version?: string
  required_metrics: boolean
}

// What match() holds: a field of the record or a path parameter of a route.
export interface WorkspacePolicyMatch {
  enabled_actions?: any[]
  mode?: string
  pinned_client_version?: string
  required_metrics?: boolean
}

export interface WorkspacePolicyLoadMatch {
  enabled_actions?: any[]
  mode?: string
  pinned_client_version?: string
  required_metrics?: boolean
}

export interface WorkspacePolicyUpdateData {
  enabled_actions?: any[]
  mode?: string
  pinned_client_version?: string
  required_metrics?: boolean
}

