// Typed models for the Codag SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types are mapped
// from the canonical type sentinels. Do not edit by hand.
//
// These are DOCUMENTARY: the SDK runtime is dynamic (ops take/return the
// `Value` enum), so nothing consumes these structs yet — they mirror the
// entity/op shapes for reference and IDE support.

import Foundation

/// ActionEnvelope is the typed data model for the action_envelope entity.
public struct ActionEnvelope {
  public var actionId: String
  public var clientVersion: String?
  public var content: String?
  public var decision: String
  public var harness: String?
  public var id: String?
  public var intent: String?
  public var kind: String
  public var model: String?
  public var provider: String?
  public var reason: String?
  public var result: String?
  public var retrievalHandle: String?
  public var selectors: [Value]
  public var sessionId: String?
  public var task: String?
  public var tool: VMap?
  public var usage: VMap
}

/// ActionEnvelopeCreateData is the typed request payload for ActionEnvelope.create.
public struct ActionEnvelopeCreateData {
  public var clientVersion: String?
  public var harness: String?
  public var id: String
  public var intent: String?
  public var kind: String
  public var model: String?
  public var provider: String?
  public var result: String
  public var retrievalHandle: String?
  public var sessionId: String?
  public var task: String?
  public var tool: VMap
}

/// Breakdown is the typed data model for the breakdown entity.
public struct Breakdown {
}

/// BreakdownLoadMatch is the typed request payload for Breakdown.load.
public struct BreakdownLoadMatch {
  public var days: Int?
  public var dimension: String?
}

/// Health is the typed data model for the health entity.
public struct Health {
}

/// HealthLoadMatch is the typed request payload for Health.load.
public struct HealthLoadMatch {
}

/// MetricsBatch is the typed data model for the metrics_batch entity.
public struct MetricsBatch {
  public var accepted: Int
  public var events: [Value]?
}

/// MetricsBatchCreateData is the typed request payload for MetricsBatch.create.
public struct MetricsBatchCreateData {
  public var events: [Value]
}

/// ModelPrice is the typed data model for the model_price entity.
public struct ModelPrice {
  public var asOf: String
  public var cacheWriteBasis: String?
  public var cacheWriteUsdPerMtok: Double
  public var cachedInputUsdPerMtok: Double
  public var inputUsdPerMtok: Double
  public var modelPattern: String
  public var outputUsdPerMtok: Double
  public var priceValidThrough: String?
  public var provider: String
  public var sourceUrl: String?
}

/// ModelPriceListMatch is the typed request payload for ModelPrice.list.
public struct ModelPriceListMatch {
  public var asOf: String?
  public var cacheWriteBasis: String?
  public var cacheWriteUsdPerMtok: Double?
  public var cachedInputUsdPerMtok: Double?
  public var inputUsdPerMtok: Double?
  public var modelPattern: String?
  public var outputUsdPerMtok: Double?
  public var priceValidThrough: String?
  public var provider: String?
  public var sourceUrl: String?
}

/// Reliability is the typed data model for the reliability entity.
public struct Reliability {
}

/// ReliabilityLoadMatch is the typed request payload for Reliability.load.
public struct ReliabilityLoadMatch {
  public var days: Int?
}

/// Report is the typed data model for the report entity.
public struct Report {
}

/// ReportLoadMatch is the typed request payload for Report.load.
public struct ReportLoadMatch {
}

/// Status is the typed data model for the status entity.
public struct Status {
}

/// StatusLoadMatch is the typed request payload for Status.load.
public struct StatusLoadMatch {
}

/// Timeseries is the typed data model for the timeseries entity.
public struct Timeseries {
}

/// TimeseriesLoadMatch is the typed request payload for Timeseries.load.
public struct TimeseriesLoadMatch {
  public var days: Int?
}

/// UsageSummary is the typed data model for the usage_summary entity.
public struct UsageSummary {
  public var avoidedTokens: Int
  public var byAction: VMap
  public var bytesIncluded: Int
  public var bytesUsed: Int
  public var equivalentSavingsMicrousd: VMap
  public var estimatedProviderSpendMicrousd: Int
  public var estimatedSavedMicrousd: Int
  public var observedTokens: Int
  public var periodEnd: String
  public var periodStart: String
  public var planTier: String
}

/// UsageSummaryLoadMatch is the typed request payload for UsageSummary.load.
public struct UsageSummaryLoadMatch {
  public var avoidedTokens: Int?
  public var byAction: VMap?
  public var bytesIncluded: Int?
  public var bytesUsed: Int?
  public var equivalentSavingsMicrousd: VMap?
  public var estimatedProviderSpendMicrousd: Int?
  public var estimatedSavedMicrousd: Int?
  public var observedTokens: Int?
  public var periodEnd: String?
  public var periodStart: String?
  public var planTier: String?
}

/// WorkspacePolicy is the typed data model for the workspace_policy entity.
public struct WorkspacePolicy {
  public var enabledActions: [Value]
  public var mode: String
  public var pinnedClientVersion: String?
  public var requiredMetrics: Bool
}

/// WorkspacePolicyLoadMatch is the typed request payload for WorkspacePolicy.load.
public struct WorkspacePolicyLoadMatch {
  public var enabledActions: [Value]?
  public var mode: String?
  public var pinnedClientVersion: String?
  public var requiredMetrics: Bool?
}

/// WorkspacePolicyUpdateData is the typed request payload for WorkspacePolicy.update.
public struct WorkspacePolicyUpdateData {
  public var enabledActions: [Value]?
  public var mode: String?
  public var pinnedClientVersion: String?
  public var requiredMetrics: Bool?
}

