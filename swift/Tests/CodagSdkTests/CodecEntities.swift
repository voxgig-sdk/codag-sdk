// The entities the codec and binary suites drive, and their binary handles; generated per model.

import Foundation

@testable import CodagSdk

enum CodecEntities {
  // An entity's binary handle, whatever the entity's class.
  struct AnyHandle {
    let bytes: (VMap?, VMap?) throws -> Data
    let put: (Any, VMap?, VMap?) throws -> CodagEntityBase
    let stream: (VMap?, VMap?) throws -> BinaryReadStream
    let pipe: (Any, VMap?, VMap?) throws -> CodagEntityBase
    let save: (String, VMap?, VMap?) throws -> CodagEntityBase
    let saveInto: (String, VMap?, VMap?) throws -> CodagEntityBase
    let info: () throws -> VMap?
    let token: () throws -> VMap?
  }

  // An upload session entity's send(), token() and resume().
  struct AnySession {
    let send: (Any, VMap?, VMap?) throws -> CodagEntityBase
    let token: () throws -> VMap
    let resume: (VMap) throws -> CodagEntityBase
  }

  static let entities: [String: (CodagSDK) -> CodagEntityBase] = [
    "action_envelope": { $0.ActionEnvelope() },
    "breakdown": { $0.Breakdown() },
    "health": { $0.Health() },
    "metrics_batch": { $0.MetricsBatch() },
    "model_price": { $0.ModelPrice() },
    "reliability": { $0.Reliability() },
    "report": { $0.Report() },
    "status": { $0.Status() },
    "timeseries": { $0.Timeseries() },
    "usage_summary": { $0.UsageSummary() },
    "workspace_policy": { $0.WorkspacePolicy() },
  ]

  static func handle(_ entity: CodagEntityBase, _ slot: String?) -> AnyHandle? {
    return nil
  }

  static func session(_ entity: CodagEntityBase) -> AnySession? {
    return nil
  }
}
