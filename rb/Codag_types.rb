# frozen_string_literal: true

# Typed models for the Codag SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
# params (op.<name>.points[].g.params[]). Member types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Ruby types are unenforced; these YARD
# annotations document the shapes. Do not edit by hand.

module Codag
  # ActionEnvelope entity data model.
  #
  # @!attribute [rw] action_id
  #   @return [String]
  #
  # @!attribute [rw] client_version
  #   @return [String, nil]
  #
  # @!attribute [rw] content
  #   @return [String, nil]
  #
  # @!attribute [rw] decision
  #   @return [String]
  #
  # @!attribute [rw] harness
  #   @return [String, nil]
  #
  # @!attribute [rw] id
  #   @return [String, nil]
  #
  # @!attribute [rw] intent
  #   @return [String, nil]
  #
  # @!attribute [rw] kind
  #   @return [String]
  #
  # @!attribute [rw] model
  #   @return [String, nil]
  #
  # @!attribute [rw] provider
  #   @return [String, nil]
  #
  # @!attribute [rw] reason
  #   @return [String, nil]
  #
  # @!attribute [rw] result
  #   @return [String, nil]
  #
  # @!attribute [rw] retrieval_handle
  #   @return [String, nil]
  #
  # @!attribute [rw] selectors
  #   @return [Array]
  #
  # @!attribute [rw] session_id
  #   @return [String, nil]
  #
  # @!attribute [rw] task
  #   @return [String, nil]
  #
  # @!attribute [rw] tool
  #   @return [Hash, nil]
  #
  # @!attribute [rw] usage
  #   @return [Hash]
  ActionEnvelope = Struct.new(
    :action_id,
    :client_version,
    :content,
    :decision,
    :harness,
    :id,
    :intent,
    :kind,
    :model,
    :provider,
    :reason,
    :result,
    :retrieval_handle,
    :selectors,
    :session_id,
    :task,
    :tool,
    :usage,
    keyword_init: true
  )

  # Request payload for ActionEnvelope#create.
  #
  # @!attribute [rw] client_version
  #   @return [String, nil]
  #
  # @!attribute [rw] harness
  #   @return [String, nil]
  #
  # @!attribute [rw] id
  #   @return [String]
  #
  # @!attribute [rw] intent
  #   @return [String, nil]
  #
  # @!attribute [rw] kind
  #   @return [String]
  #
  # @!attribute [rw] model
  #   @return [String, nil]
  #
  # @!attribute [rw] provider
  #   @return [String, nil]
  #
  # @!attribute [rw] result
  #   @return [String]
  #
  # @!attribute [rw] retrieval_handle
  #   @return [String, nil]
  #
  # @!attribute [rw] session_id
  #   @return [String, nil]
  #
  # @!attribute [rw] task
  #   @return [String, nil]
  #
  # @!attribute [rw] tool
  #   @return [Hash]
  ActionEnvelopeCreateData = Struct.new(
    :client_version,
    :harness,
    :id,
    :intent,
    :kind,
    :model,
    :provider,
    :result,
    :retrieval_handle,
    :session_id,
    :task,
    :tool,
    keyword_init: true
  )

  # Breakdown entity data model.
  class Breakdown
  end

  # Request payload for Breakdown#load.
  #
  # @!attribute [rw] days
  #   @return [Integer, nil]
  #
  # @!attribute [rw] dimension
  #   @return [String, nil]
  BreakdownLoadMatch = Struct.new(
    :days,
    :dimension,
    keyword_init: true
  )

  # Health entity data model.
  class Health
  end

  # Request payload for Health#load.
  class HealthLoadMatch
  end

  # MetricsBatch entity data model.
  #
  # @!attribute [rw] accepted
  #   @return [Integer]
  #
  # @!attribute [rw] events
  #   @return [Array, nil]
  MetricsBatch = Struct.new(
    :accepted,
    :events,
    keyword_init: true
  )

  # Request payload for MetricsBatch#create.
  #
  # @!attribute [rw] events
  #   @return [Array]
  MetricsBatchCreateData = Struct.new(
    :events,
    keyword_init: true
  )

  # ModelPrice entity data model.
  #
  # @!attribute [rw] as_of
  #   @return [String]
  #
  # @!attribute [rw] cache_write_basis
  #   @return [String, nil]
  #
  # @!attribute [rw] cache_write_usd_per_mtok
  #   @return [Float]
  #
  # @!attribute [rw] cached_input_usd_per_mtok
  #   @return [Float]
  #
  # @!attribute [rw] input_usd_per_mtok
  #   @return [Float]
  #
  # @!attribute [rw] model_pattern
  #   @return [String]
  #
  # @!attribute [rw] output_usd_per_mtok
  #   @return [Float]
  #
  # @!attribute [rw] price_valid_through
  #   @return [String, nil]
  #
  # @!attribute [rw] provider
  #   @return [String]
  #
  # @!attribute [rw] source_url
  #   @return [String, nil]
  ModelPrice = Struct.new(
    :as_of,
    :cache_write_basis,
    :cache_write_usd_per_mtok,
    :cached_input_usd_per_mtok,
    :input_usd_per_mtok,
    :model_pattern,
    :output_usd_per_mtok,
    :price_valid_through,
    :provider,
    :source_url,
    keyword_init: true
  )

  # Request payload for ModelPrice#list.
  #
  # @!attribute [rw] as_of
  #   @return [String, nil]
  #
  # @!attribute [rw] cache_write_basis
  #   @return [String, nil]
  #
  # @!attribute [rw] cache_write_usd_per_mtok
  #   @return [Float, nil]
  #
  # @!attribute [rw] cached_input_usd_per_mtok
  #   @return [Float, nil]
  #
  # @!attribute [rw] input_usd_per_mtok
  #   @return [Float, nil]
  #
  # @!attribute [rw] model_pattern
  #   @return [String, nil]
  #
  # @!attribute [rw] output_usd_per_mtok
  #   @return [Float, nil]
  #
  # @!attribute [rw] price_valid_through
  #   @return [String, nil]
  #
  # @!attribute [rw] provider
  #   @return [String, nil]
  #
  # @!attribute [rw] source_url
  #   @return [String, nil]
  ModelPriceListMatch = Struct.new(
    :as_of,
    :cache_write_basis,
    :cache_write_usd_per_mtok,
    :cached_input_usd_per_mtok,
    :input_usd_per_mtok,
    :model_pattern,
    :output_usd_per_mtok,
    :price_valid_through,
    :provider,
    :source_url,
    keyword_init: true
  )

  # Reliability entity data model.
  class Reliability
  end

  # Request payload for Reliability#load.
  #
  # @!attribute [rw] days
  #   @return [Integer, nil]
  ReliabilityLoadMatch = Struct.new(
    :days,
    keyword_init: true
  )

  # Report entity data model.
  class Report
  end

  # Request payload for Report#load.
  class ReportLoadMatch
  end

  # Status entity data model.
  class Status
  end

  # Request payload for Status#load.
  class StatusLoadMatch
  end

  # Timeseries entity data model.
  class Timeseries
  end

  # Request payload for Timeseries#load.
  #
  # @!attribute [rw] days
  #   @return [Integer, nil]
  TimeseriesLoadMatch = Struct.new(
    :days,
    keyword_init: true
  )

  # UsageSummary entity data model.
  #
  # @!attribute [rw] avoided_tokens
  #   @return [Integer]
  #
  # @!attribute [rw] by_action
  #   @return [Hash]
  #
  # @!attribute [rw] bytes_included
  #   @return [Integer]
  #
  # @!attribute [rw] bytes_used
  #   @return [Integer]
  #
  # @!attribute [rw] equivalent_savings_microusd
  #   @return [Hash]
  #
  # @!attribute [rw] estimated_provider_spend_microusd
  #   @return [Integer]
  #
  # @!attribute [rw] estimated_saved_microusd
  #   @return [Integer]
  #
  # @!attribute [rw] observed_tokens
  #   @return [Integer]
  #
  # @!attribute [rw] period_end
  #   @return [String]
  #
  # @!attribute [rw] period_start
  #   @return [String]
  #
  # @!attribute [rw] plan_tier
  #   @return [String]
  UsageSummary = Struct.new(
    :avoided_tokens,
    :by_action,
    :bytes_included,
    :bytes_used,
    :equivalent_savings_microusd,
    :estimated_provider_spend_microusd,
    :estimated_saved_microusd,
    :observed_tokens,
    :period_end,
    :period_start,
    :plan_tier,
    keyword_init: true
  )

  # Request payload for UsageSummary#load.
  #
  # @!attribute [rw] avoided_tokens
  #   @return [Integer, nil]
  #
  # @!attribute [rw] by_action
  #   @return [Hash, nil]
  #
  # @!attribute [rw] bytes_included
  #   @return [Integer, nil]
  #
  # @!attribute [rw] bytes_used
  #   @return [Integer, nil]
  #
  # @!attribute [rw] equivalent_savings_microusd
  #   @return [Hash, nil]
  #
  # @!attribute [rw] estimated_provider_spend_microusd
  #   @return [Integer, nil]
  #
  # @!attribute [rw] estimated_saved_microusd
  #   @return [Integer, nil]
  #
  # @!attribute [rw] observed_tokens
  #   @return [Integer, nil]
  #
  # @!attribute [rw] period_end
  #   @return [String, nil]
  #
  # @!attribute [rw] period_start
  #   @return [String, nil]
  #
  # @!attribute [rw] plan_tier
  #   @return [String, nil]
  UsageSummaryLoadMatch = Struct.new(
    :avoided_tokens,
    :by_action,
    :bytes_included,
    :bytes_used,
    :equivalent_savings_microusd,
    :estimated_provider_spend_microusd,
    :estimated_saved_microusd,
    :observed_tokens,
    :period_end,
    :period_start,
    :plan_tier,
    keyword_init: true
  )

  # WorkspacePolicy entity data model.
  #
  # @!attribute [rw] enabled_actions
  #   @return [Array]
  #
  # @!attribute [rw] mode
  #   @return [String]
  #
  # @!attribute [rw] pinned_client_version
  #   @return [String, nil]
  #
  # @!attribute [rw] required_metrics
  #   @return [Boolean]
  WorkspacePolicy = Struct.new(
    :enabled_actions,
    :mode,
    :pinned_client_version,
    :required_metrics,
    keyword_init: true
  )

  # Request payload for WorkspacePolicy#load.
  #
  # @!attribute [rw] enabled_actions
  #   @return [Array, nil]
  #
  # @!attribute [rw] mode
  #   @return [String, nil]
  #
  # @!attribute [rw] pinned_client_version
  #   @return [String, nil]
  #
  # @!attribute [rw] required_metrics
  #   @return [Boolean, nil]
  WorkspacePolicyLoadMatch = Struct.new(
    :enabled_actions,
    :mode,
    :pinned_client_version,
    :required_metrics,
    keyword_init: true
  )

  # Request payload for WorkspacePolicy#update.
  #
  # @!attribute [rw] enabled_actions
  #   @return [Array, nil]
  #
  # @!attribute [rw] mode
  #   @return [String, nil]
  #
  # @!attribute [rw] pinned_client_version
  #   @return [String, nil]
  #
  # @!attribute [rw] required_metrics
  #   @return [Boolean, nil]
  WorkspacePolicyUpdateData = Struct.new(
    :enabled_actions,
    :mode,
    :pinned_client_version,
    :required_metrics,
    keyword_init: true
  )

end
