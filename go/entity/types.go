// Typed models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
package entity

import (
	"encoding/json"

	"github.com/voxgig-sdk/codag-sdk/go/core"
)

// ActionEnvelope is the typed data model for the action_envelope entity.
type ActionEnvelope struct {
	ActionId string `json:"action_id"`
	ClientVersion *string `json:"client_version,omitempty"`
	Content *string `json:"content,omitempty"`
	Decision string `json:"decision"`
	Harness *string `json:"harness,omitempty"`
	Id *string `json:"id,omitempty"`
	Intent *string `json:"intent,omitempty"`
	Kind string `json:"kind"`
	Model *string `json:"model,omitempty"`
	Provider *string `json:"provider,omitempty"`
	Reason *string `json:"reason,omitempty"`
	Result *string `json:"result,omitempty"`
	RetrievalHandle *string `json:"retrieval_handle,omitempty"`
	Selectors []any `json:"selectors"`
	SessionId *string `json:"session_id,omitempty"`
	Task *string `json:"task,omitempty"`
	Tool *map[string]any `json:"tool,omitempty"`
	Usage map[string]any `json:"usage"`
}

// ActionEnvelopeCreateData is the typed request payload for ActionEnvelopeEntity.CreateTyped.
type ActionEnvelopeCreateData struct {
	ClientVersion *string `json:"client_version,omitempty"`
	Harness *string `json:"harness,omitempty"`
	Id string `json:"id"`
	Intent *string `json:"intent,omitempty"`
	Kind string `json:"kind"`
	Model *string `json:"model,omitempty"`
	Provider *string `json:"provider,omitempty"`
	Result string `json:"result"`
	RetrievalHandle *string `json:"retrieval_handle,omitempty"`
	SessionId *string `json:"session_id,omitempty"`
	Task *string `json:"task,omitempty"`
	Tool map[string]any `json:"tool"`
}

// Breakdown is the typed data model for the breakdown entity.
type Breakdown struct {
}

// BreakdownLoadMatch is the typed request payload for BreakdownEntity.LoadTyped.
type BreakdownLoadMatch struct {
	Days *int `json:"days,omitempty"`
	Dimension *string `json:"dimension,omitempty"`
}

// Health is the typed data model for the health entity.
type Health struct {
}

// HealthLoadMatch is the typed request payload for HealthEntity.LoadTyped.
type HealthLoadMatch struct {
}

// MetricsBatch is the typed data model for the metrics_batch entity.
type MetricsBatch struct {
	Accepted int `json:"accepted"`
	Events *[]any `json:"events,omitempty"`
}

// MetricsBatchCreateData is the typed request payload for MetricsBatchEntity.CreateTyped.
type MetricsBatchCreateData struct {
	Events []any `json:"events"`
}

// ModelPrice is the typed data model for the model_price entity.
type ModelPrice struct {
	AsOf string `json:"as_of"`
	CacheWriteBasis *string `json:"cache_write_basis,omitempty"`
	CacheWriteUsdPerMtok float64 `json:"cache_write_usd_per_mtok"`
	CachedInputUsdPerMtok float64 `json:"cached_input_usd_per_mtok"`
	InputUsdPerMtok float64 `json:"input_usd_per_mtok"`
	ModelPattern string `json:"model_pattern"`
	OutputUsdPerMtok float64 `json:"output_usd_per_mtok"`
	PriceValidThrough *string `json:"price_valid_through,omitempty"`
	Provider string `json:"provider"`
	SourceUrl *string `json:"source_url,omitempty"`
}

// ModelPriceListMatch is the typed request payload for ModelPriceEntity.ListTyped.
type ModelPriceListMatch struct {
	AsOf *string `json:"as_of,omitempty"`
	CacheWriteBasis *string `json:"cache_write_basis,omitempty"`
	CacheWriteUsdPerMtok *float64 `json:"cache_write_usd_per_mtok,omitempty"`
	CachedInputUsdPerMtok *float64 `json:"cached_input_usd_per_mtok,omitempty"`
	InputUsdPerMtok *float64 `json:"input_usd_per_mtok,omitempty"`
	ModelPattern *string `json:"model_pattern,omitempty"`
	OutputUsdPerMtok *float64 `json:"output_usd_per_mtok,omitempty"`
	PriceValidThrough *string `json:"price_valid_through,omitempty"`
	Provider *string `json:"provider,omitempty"`
	SourceUrl *string `json:"source_url,omitempty"`
}

// Reliability is the typed data model for the reliability entity.
type Reliability struct {
}

// ReliabilityLoadMatch is the typed request payload for ReliabilityEntity.LoadTyped.
type ReliabilityLoadMatch struct {
	Days *int `json:"days,omitempty"`
}

// Report is the typed data model for the report entity.
type Report struct {
}

// ReportLoadMatch is the typed request payload for ReportEntity.LoadTyped.
type ReportLoadMatch struct {
}

// Status is the typed data model for the status entity.
type Status struct {
}

// StatusLoadMatch is the typed request payload for StatusEntity.LoadTyped.
type StatusLoadMatch struct {
}

// Timeseries is the typed data model for the timeseries entity.
type Timeseries struct {
}

// TimeseriesLoadMatch is the typed request payload for TimeseriesEntity.LoadTyped.
type TimeseriesLoadMatch struct {
	Days *int `json:"days,omitempty"`
}

// UsageSummary is the typed data model for the usage_summary entity.
type UsageSummary struct {
	AvoidedTokens int `json:"avoided_tokens"`
	ByAction map[string]any `json:"by_action"`
	BytesIncluded int `json:"bytes_included"`
	BytesUsed int `json:"bytes_used"`
	EquivalentSavingsMicrousd map[string]any `json:"equivalent_savings_microusd"`
	EstimatedProviderSpendMicrousd int `json:"estimated_provider_spend_microusd"`
	EstimatedSavedMicrousd int `json:"estimated_saved_microusd"`
	ObservedTokens int `json:"observed_tokens"`
	PeriodEnd string `json:"period_end"`
	PeriodStart string `json:"period_start"`
	PlanTier string `json:"plan_tier"`
}

// UsageSummaryLoadMatch is the typed request payload for UsageSummaryEntity.LoadTyped.
type UsageSummaryLoadMatch struct {
	AvoidedTokens *int `json:"avoided_tokens,omitempty"`
	ByAction *map[string]any `json:"by_action,omitempty"`
	BytesIncluded *int `json:"bytes_included,omitempty"`
	BytesUsed *int `json:"bytes_used,omitempty"`
	EquivalentSavingsMicrousd *map[string]any `json:"equivalent_savings_microusd,omitempty"`
	EstimatedProviderSpendMicrousd *int `json:"estimated_provider_spend_microusd,omitempty"`
	EstimatedSavedMicrousd *int `json:"estimated_saved_microusd,omitempty"`
	ObservedTokens *int `json:"observed_tokens,omitempty"`
	PeriodEnd *string `json:"period_end,omitempty"`
	PeriodStart *string `json:"period_start,omitempty"`
	PlanTier *string `json:"plan_tier,omitempty"`
}

// WorkspacePolicy is the typed data model for the workspace_policy entity.
type WorkspacePolicy struct {
	EnabledActions []any `json:"enabled_actions"`
	Mode string `json:"mode"`
	PinnedClientVersion *string `json:"pinned_client_version,omitempty"`
	RequiredMetrics bool `json:"required_metrics"`
}

// WorkspacePolicyLoadMatch is the typed request payload for WorkspacePolicyEntity.LoadTyped.
type WorkspacePolicyLoadMatch struct {
	EnabledActions *[]any `json:"enabled_actions,omitempty"`
	Mode *string `json:"mode,omitempty"`
	PinnedClientVersion *string `json:"pinned_client_version,omitempty"`
	RequiredMetrics *bool `json:"required_metrics,omitempty"`
}

// WorkspacePolicyUpdateData is the typed request payload for WorkspacePolicyEntity.UpdateTyped.
type WorkspacePolicyUpdateData struct {
	EnabledActions *[]any `json:"enabled_actions,omitempty"`
	Mode *string `json:"mode,omitempty"`
	PinnedClientVersion *string `json:"pinned_client_version,omitempty"`
	RequiredMetrics *bool `json:"required_metrics,omitempty"`
}

// asMap turns a typed request/data struct into the map[string]any the
// runtime op pipeline consumes, honouring the json tags above.
func asMap(v any) map[string]any {
	out := map[string]any{}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// entityData unwraps an entity to its data map.
//
// Operations resolve to the ENTITY, not the raw data, and an
// entity's fields are UNEXPORTED — marshalling one directly yields `{}`, so
// every typed accessor would silently hand back a zero-valued struct. The
// typed boundary therefore takes the data hop first.
func entityData(v any) any {
	if ent, ok := v.(core.Entity); ok {
		return ent.Data()
	}
	return v
}

// typedFrom decodes a runtime value (an entity, or the map[string]any the op
// pipeline produced) into a typed model T via a JSON round-trip. On any error
// it returns the zero value of T; the op's own (value, error) tuple carries
// the real error.
func typedFrom[T any](v any) T {
	var out T
	v = entityData(v)
	if v == nil {
		return out
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// typedSliceFrom decodes a runtime list value into a typed slice []T via a
// JSON round-trip, for list ops. `list` resolves to a slice of ENTITY
// instances, so each element takes the data hop.
func typedSliceFrom[T any](v any) []T {
	var out []T
	if v == nil {
		return out
	}
	if list, ok := v.([]any); ok {
		unwrapped := make([]any, 0, len(list))
		for _, item := range list {
			unwrapped = append(unwrapped, entityData(item))
		}
		v = unwrapped
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}
