export interface ActionEnvelope {
    action_id: string;
    client_version?: string;
    content?: string;
    decision: string;
    harness?: string;
    id?: string;
    intent?: string;
    kind: string;
    model?: string;
    provider?: string;
    reason?: string;
    result?: string;
    retrieval_handle?: string;
    selectors: any[];
    session_id?: string;
    task?: string;
    tool?: Record<string, any>;
    usage: Record<string, any>;
}
export interface ActionEnvelopeMatch {
    action_id?: string;
    client_version?: string;
    content?: string;
    decision?: string;
    harness?: string;
    id?: string;
    intent?: string;
    kind?: string;
    model?: string;
    provider?: string;
    reason?: string;
    result?: string;
    retrieval_handle?: string;
    selectors?: any[];
    session_id?: string;
    task?: string;
    tool?: Record<string, any>;
    usage?: Record<string, any>;
}
export interface ActionEnvelopeCreateData {
    client_version?: string;
    harness?: string;
    id: string;
    intent?: string;
    kind: string;
    model?: string;
    provider?: string;
    result: string;
    retrieval_handle?: string;
    session_id?: string;
    task?: string;
    tool: Record<string, any>;
}
export interface Breakdown {
}
export interface BreakdownMatch {
}
export interface BreakdownLoadMatch {
    days?: number;
    dimension?: string;
}
export interface Health {
}
export interface HealthMatch {
}
export interface HealthLoadMatch {
}
export interface MetricsBatch {
    accepted: number;
    events?: any[];
}
export interface MetricsBatchMatch {
    accepted?: number;
    events?: any[];
}
export interface MetricsBatchCreateData {
    events: any[];
}
export interface ModelPrice {
    as_of: string;
    cache_write_basis?: string;
    cache_write_usd_per_mtok: number;
    cached_input_usd_per_mtok: number;
    input_usd_per_mtok: number;
    model_pattern: string;
    output_usd_per_mtok: number;
    price_valid_through?: string;
    provider: string;
    source_url?: string;
}
export interface ModelPriceMatch {
    as_of?: string;
    cache_write_basis?: string;
    cache_write_usd_per_mtok?: number;
    cached_input_usd_per_mtok?: number;
    input_usd_per_mtok?: number;
    model_pattern?: string;
    output_usd_per_mtok?: number;
    price_valid_through?: string;
    provider?: string;
    source_url?: string;
}
export interface ModelPriceListMatch {
    as_of?: string;
    cache_write_basis?: string;
    cache_write_usd_per_mtok?: number;
    cached_input_usd_per_mtok?: number;
    input_usd_per_mtok?: number;
    model_pattern?: string;
    output_usd_per_mtok?: number;
    price_valid_through?: string;
    provider?: string;
    source_url?: string;
}
export interface Reliability {
}
export interface ReliabilityMatch {
}
export interface ReliabilityLoadMatch {
    days?: number;
}
export interface Report {
}
export interface ReportMatch {
}
export interface ReportLoadMatch {
}
export interface Status {
}
export interface StatusMatch {
}
export interface StatusLoadMatch {
}
export interface Timeseries {
}
export interface TimeseriesMatch {
}
export interface TimeseriesLoadMatch {
    days?: number;
}
export interface UsageSummary {
    avoided_tokens: number;
    by_action: Record<string, any>;
    bytes_included: number;
    bytes_used: number;
    equivalent_savings_microusd: Record<string, any>;
    estimated_provider_spend_microusd: number;
    estimated_saved_microusd: number;
    observed_tokens: number;
    period_end: string;
    period_start: string;
    plan_tier: string;
}
export interface UsageSummaryMatch {
    avoided_tokens?: number;
    by_action?: Record<string, any>;
    bytes_included?: number;
    bytes_used?: number;
    equivalent_savings_microusd?: Record<string, any>;
    estimated_provider_spend_microusd?: number;
    estimated_saved_microusd?: number;
    observed_tokens?: number;
    period_end?: string;
    period_start?: string;
    plan_tier?: string;
}
export interface UsageSummaryLoadMatch {
    avoided_tokens?: number;
    by_action?: Record<string, any>;
    bytes_included?: number;
    bytes_used?: number;
    equivalent_savings_microusd?: Record<string, any>;
    estimated_provider_spend_microusd?: number;
    estimated_saved_microusd?: number;
    observed_tokens?: number;
    period_end?: string;
    period_start?: string;
    plan_tier?: string;
}
export interface WorkspacePolicy {
    enabled_actions: any[];
    mode: string;
    pinned_client_version?: string;
    required_metrics: boolean;
}
export interface WorkspacePolicyMatch {
    enabled_actions?: any[];
    mode?: string;
    pinned_client_version?: string;
    required_metrics?: boolean;
}
export interface WorkspacePolicyLoadMatch {
    enabled_actions?: any[];
    mode?: string;
    pinned_client_version?: string;
    required_metrics?: boolean;
}
export interface WorkspacePolicyUpdateData {
    enabled_actions?: any[];
    mode?: string;
    pinned_client_version?: string;
    required_metrics?: boolean;
}
