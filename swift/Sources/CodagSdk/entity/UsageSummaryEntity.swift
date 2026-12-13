// UsageSummary entity client for the Codag SDK.

import Foundation

public final class UsageSummaryEntity: CodagEntityBase {
  public init(_ client: CodagSDK, _ entopts: VMap? = nil) {
    super.init(client, entopts, "usage_summary")
  }

  public override func make() -> Entity {
    return UsageSummaryEntity(client, cloneOpts())
  }



  public override func load(_ reqmatch: VMap?, _ ctrl: VMap?) throws -> Value {
    var ctxmap: [String: Any?] = ["opname": "load", "match": match, "data": data.asMap ?? VMap()]
    if let ctrl = ctrl { ctxmap["ctrl"] = ctrl }
    if let reqmatch = reqmatch { ctxmap["reqmatch"] = reqmatch }
    let ctx = utility.makeContext(ctxmap, entctx)
  
    return try runOp(ctx) {
      if let result = ctx.result {
        if let rm = result.resmatch { self.match = rm }
        if !isNil(result.resdata) {
          self.data = .map(clone(result.resdata).asMap ?? VMap())
        }
      }
    }
  }

  // (list not defined by this API - base class throws unsupportedOp)

  // (create not defined by this API - base class throws unsupportedOp)

  // (update not defined by this API - base class throws unsupportedOp)

  // (patch not defined by this API - base class throws unsupportedOp)

  // (remove not defined by this API - base class throws unsupportedOp)
}
