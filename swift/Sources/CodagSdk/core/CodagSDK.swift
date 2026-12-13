// Codag SDK client.
//
// SDK TYPES ARE MODULE-QUALIFIED IN THIS FILE (`CodagSdk.VMap`, not
// `VMap`), and only in this file. MainEntity_swift emits one accessor PER
// ENTITY into this class body, named after the entity - `Utility()`,
// `Spec()`, `Value()` for an API with entities of those names - and inside
// a class body a METHOD of that name shadows the TYPE for every unqualified
// use: `utility = Utility()` then reads as a call to the accessor, and
// `-> Utility` as a return type that does not exist. The entity TYPE is
// already renamed on such a collision (swiftSafeTypeName), but the accessor
// keeps the entity's own name, which is the public API. Qualifying by
// module - the generated module is <Name>Sdk, so `CodagSdk.` lands as
// `<Name>Sdk.` - is the one spelling a method cannot shadow. The shared
// fixture's `utility` entity is what found this; every other swift file is
// outside this class and unaffected.

import Foundation

public final class CodagSDK {
  public var mode = "live"
  private var options: CodagSdk.VMap = CodagSdk.VMap()
  private let utility: CodagSdk.Utility
  public var features: [BaseFeature] = []
  private var rootctx: CodagSdk.Context!
  // The active binary feature, set by its initFeature.
  var binaryTransfers: CodagSdk.BinaryTransfers? = nil
  // A signing feature's signer, which the base transport asks to sign each
  // redirect hop it follows itself.
  public var signer: ((CodagSdk.Context, String, CodagSdk.VMap) throws -> CodagSdk.VMap)?

  public init(_ optionsIn: CodagSdk.VMap? = nil) {
    utility = CodagSdk.Utility()

    // The process-wide config (sdkgen rung L2): read-only on the request path,
    // so every client shares one rather than rebuilding it.
    let config = SdkConfig.sharedConfig()

    var ctxmap: [String: Any?] = [
      "client": self,
      "utility": utility,
      "config": config,
      "shared": CodagSdk.VMap(),
    ]
    if let o = optionsIn { ctxmap["options"] = o }

    rootctx = utility.makeContext(ctxmap, nil)

    options = utility.makeOptions(rootctx)

    if gpath(options, "feature", "test", "active") == .bool(true) {
      mode = "test"
    }

    rootctx.options = options

    // Add features in the resolved order (makeOptions puts an explicit list
    // order first, else defaults to test-first). Ordering matters: the `test`
    // feature installs the base mock transport and the features whose model
    // declares `transport: 'wrap'` wrap whatever is current, so `test`
    // must be added before them to sit at the base of the chain.
    let featureOpts = gp(options, "feature").asMap ?? CodagSdk.VMap()
    func active(_ fname: String) -> Bool {
      gp(featureOpts, fname).asMap?.entries["active"]?.asBool == true
    }
    let extend: [BaseFeature] = (gp(options, "extend").asList?.items ?? [])
      .compactMap { $0.asNative as? BaseFeature }
    var placed: [BaseFeature] = []
    if let featureOrder = gpath(options, "__derived__", "featureorder").asList {
      for fnameVal in featureOrder.items {
        let fname = fnameVal.asString ?? ""
        if fname == "" || !active(fname) {
          continue
        }
        let gen = SdkConfig.makeFeature(fname)
        // An active name with no generated class is legal when an
        // extend-supplied instance carries that name (station's adopt
        // path): the instance takes the slot the order gives its name.
        if gen.getName() != fname, let carried = extend.first(where: { $0.getName() == fname }) {
          placed.append(carried)
          utility.featureAdd(rootctx, carried)
        } else {
          utility.featureAdd(rootctx, gen)
        }
      }
    }

    // An extend feature is active by its option, else by its own flag.
    func extActive(_ feat: BaseFeature) -> Bool {
      gp(featureOpts, feat.getName()).asMap?.entries["active"]?.asBool ?? feat.getActive()
    }
    for feat in extend where !placed.contains(where: { $0 === feat }) && extActive(feat) {
      utility.featureAdd(rootctx, feat)
    }

    // A signer wraps the base transport wherever it sits in the order: it
    // inits after the last base feature and before every wrapping one.
    func role(_ f: BaseFeature) -> String {
      gpath(config, "feature", f.getName(), "transport").asString ?? ""
    }
    let rest = features.filter { "sign" != role($0) }
    let at = (rest.lastIndex { "base" == role($0) } ?? -1) + 1
    let signers = features.filter { "sign" == role($0) }
    for f in Array(rest[..<at]) + signers + Array(rest[at...]) {
      utility.featureInit(rootctx, f)
    }

    utility.featureHook(rootctx, "PostConstruct")
  }

  public func optionsMap() -> CodagSdk.VMap {
    return clone(.map(options)).asMap ?? CodagSdk.VMap()
  }

  public func getUtility() -> CodagSdk.Utility {
    return CodagSdk.Utility.copy(utility)
  }

  public func getRootCtx() -> CodagSdk.Context {
    return rootctx
  }

  public func prepare(_ fetchargsIn: CodagSdk.VMap?) throws -> CodagSdk.VMap {
    let utility = self.utility

    let fetchargs = fetchargsIn ?? CodagSdk.VMap()

    let ctrl = gp(fetchargs, "ctrl").asMap ?? CodagSdk.VMap()

    let ctx = utility.makeContext(["opname": "prepare", "ctrl": ctrl], rootctx)

    let options = self.options

    let path = gp(fetchargs, "path").asString ?? ""
    var method = gp(fetchargs, "method").asString ?? ""
    if method == "" { method = "GET" }
    method = method.uppercased()

    if !allowed(gpath(options, "allow", "method"), method) {
      throw ctx.makeError("spec_method_allow",
        "Method \"\(method)\" not allowed by SDK option allow.method value: \""
          + (gpath(options, "allow", "method").asString ?? "") + "\"")
    }

    let pathParams = directParams(ctx, path, gp(fetchargs, "params").asMap)
    let query = gp(fetchargs, "query").asMap ?? CodagSdk.VMap()

    let headers = utility.prepareHeaders(ctx)

    let basev = gp(options, "base").asString ?? ""
    let prefix = gp(options, "prefix").asString ?? ""
    let suffix = gp(options, "suffix").asString ?? ""

    let specmap = CodagSdk.VMap()
    specmap.entries["base"] = .string(basev)
    specmap.entries["prefix"] = .string(prefix)
    specmap.entries["suffix"] = .string(suffix)
    specmap.entries["path"] = .string(path)
    specmap.entries["method"] = .string(method)
    specmap.entries["params"] = .map(pathParams)
    specmap.entries["query"] = .map(query)
    specmap.entries["headers"] = .map(headers)
    specmap.entries["body"] = gp(fetchargs, "body")
    specmap.entries["step"] = .string("start")
    ctx.spec = CodagSdk.Spec(specmap)

    // Merge user-provided headers.
    if let uhm = gp(fetchargs, "headers").asMap {
      for (k, v) in uhm.entries {
        ctx.spec!.headers.entries[k] = v
      }
    }

    // A raw request has no point to declare its response type, so it asks
    // for the JSON it reads: an API that negotiates on Accept otherwise
    // answers in its own default format. A caller's own accept wins.
    if !ctx.spec!.headers.entries.keys.contains(where: { $0.lowercased() == "accept" }) {
      ctx.spec!.headers.entries["accept"] = .string("application/json")
    }

    _ = try utility.prepareAuth(ctx)

    return try utility.makeFetchDef(ctx)
  }

  // Raw endpoint access is operator-controllable, like every entity op.
  // Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
  // either one reaches the same endpoint.
  public func direct(_ fetchargsIn: CodagSdk.VMap?) -> CodagSdk.VMap {
    if !opAllowed("direct") {
      return opDenied("direct")
    }

    return rawRequest(fetchargsIn)
  }

  // Is this raw-access op permitted by the SDK's allow.op option?
  private func opAllowed(_ op: String) -> Bool {
    return allowed(gpath(options, "allow", "op"), op)
  }

  private func opDenied(_ op: String) -> CodagSdk.VMap {
    let allow = gpath(options, "allow", "op").asString ?? ""
    let r = CodagSdk.VMap()
    r.entries["ok"] = .bool(false)
    r.entries["err"] = .nat(CodagError(
      op + "_allow",
      "CodagSDK: \(op): operation not allowed by SDK option "
        + "allow.op value: \"\(allow)\"", nil))
    return r
  }

  // Ungated request path shared by direct and graphql, each of which checks
  // its own allow.op token first. Private, rather than a flag on fetchargs:
  // a caller-supplied marker would let anyone opt straight back out of the
  // gate by passing it.
  private func rawRequest(_ fetchargsIn: CodagSdk.VMap?) -> CodagSdk.VMap {
    let utility = self.utility

    // The error is returned rather than passed through makeError, so it is
    // cleaned here.
    let fetchdef: CodagSdk.VMap
    do {
      fetchdef = try prepare(fetchargsIn)
    } catch {
      let r = CodagSdk.VMap()
      r.entries["ok"] = .bool(false)
      r.entries["err"] = utility.clean(rootctx, .nat(error))
      return r
    }

    let fetchargs = fetchargsIn ?? CodagSdk.VMap()
    let ctrl = gp(fetchargs, "ctrl").asMap ?? CodagSdk.VMap()

    let ctx = utility.makeContext(["opname": "direct", "ctrl": ctrl], rootctx)

    let url = gp(fetchdef, "url").asString ?? ""

    let fetched: CodagSdk.Value
    do {
      fetched = try utility.fetcher(ctx, url, fetchdef)
    } catch {
      let r = CodagSdk.VMap()
      r.entries["ok"] = .bool(false)
      r.entries["err"] = utility.clean(ctx, .nat(error))
      return r
    }

    if isNil(fetched) {
      let r = CodagSdk.VMap()
      r.entries["ok"] = .bool(false)
      r.entries["err"] = .nat(ctx.makeError("direct_no_response", "response: undefined"))
      return r
    }

    if let fm = fetched.asMap {
      let status = toInt(gp(fm, "status"))
      let headers = gp(fm, "headers")

      // No-body responses (204, 304) and explicit zero content-length must
      // skip JSON parsing.
      var contentLength = ""
      if let hm = headers.asMap, let cl = hm.entries["content-length"], !isNil(cl) {
        contentLength = stringify(cl)
      }
      let noBody = status == 204 || status == 304 || contentLength == "0"

      var jsonData: CodagSdk.Value = .noval
      if !noBody, let jf = gp(fm, "json").asNative as? CodagSdk.NativeCall0 {
        jsonData = jf()
      }

      var bodyErr: Swift.Error? = nil
      if !noBody, gp(fm, "unreadable") == .bool(true) {
        var failed: Swift.Error? = nil
        if status < 200 || status >= 300 {
          failed = ctx.makeError(
            "request_status", "request: \(status): \(gp(fm, "statusText").asString ?? "")")
        }
        bodyErr = CodagSdk.Response.unreadableBody(
          ctx, status, headers, gp(fm, "body"), gp(fetchdef, "headers"), failed)
      }

      let r = CodagSdk.VMap()
      r.entries["ok"] = .bool(bodyErr == nil && status >= 200 && status < 300)
      r.entries["status"] = .int(Int64(status))
      r.entries["headers"] = headers
      r.entries["data"] = jsonData
      // Bytes are not text: decoding them would invent characters.
      let textv: String? = noBody ? "" : gp(fm, "body").asString
      if let text = textv,
        !CodagSdk.Response.isBinary(nil, CodagSdk.Response.headerValue(headers, "content-type"))
      {
        r.entries["text"] = .string(text)
      }
      if let bodyErr = bodyErr {
        r.entries["err"] = utility.clean(ctx, .nat(bodyErr))
      }
      return r
    }

    let r = CodagSdk.VMap()
    r.entries["ok"] = .bool(false)
    r.entries["err"] = .nat(ctx.makeError("direct_invalid", "invalid response type"))
    return r
  }

  // Raw GraphQL access: the pressure valve that makes the generated surface's
  // deliberate omissions (per-call selection sets, typed filter builders,
  // batching, subscriptions) livable — the whole schema stays reachable.
  //
  // Thin wrapper over the same prepare/fetch path direct uses, with the one
  // thing raw direct cannot do for GraphQL: a GraphQL failure rides HTTP 200
  // as a top-level `errors` array, so status alone would report a failed
  // query as ok.
  //
  // NOTE: like direct, this bypasses the feature pipeline: no feature
  // hook runs on this path.
  public func graphql(
    _ query: String, _ variables: CodagSdk.VMap? = nil, _ ctrl: CodagSdk.VMap? = nil
  ) -> CodagSdk.VMap {
    if !opAllowed("graphql") {
      return opDenied("graphql")
    }

    let headers = CodagSdk.VMap()
    headers.entries["content-type"] = .string("application/json")

    let body = CodagSdk.VMap()
    body.entries["query"] = .string(query)
    body.entries["variables"] = .map(variables ?? CodagSdk.VMap())

    let fetchargs = CodagSdk.VMap()
    fetchargs.entries["method"] = .string("POST")
    fetchargs.entries["headers"] = .map(headers)
    fetchargs.entries["body"] = .map(body)
    fetchargs.entries["ctrl"] = .map(ctrl ?? CodagSdk.VMap())

    let res = rawRequest(fetchargs)

    // Errors are read BEFORE any status check: a GraphQL parse or validation
    // failure comes back as HTTP 400 carrying the standard { errors: [...] }
    // body, and the raw path represents a non-2xx as ok:false with no err —
    // so returning early on status would discard the server's own
    // diagnostics, which are the only useful part of that response.
    guard let errors = gp(gp(.map(res), "data"), "errors").asList,
          !errors.items.isEmpty else {
      return res
    }

    var msg = gp(errors.items[0], "message").asString ?? ""
    if msg.isEmpty { msg = "graphql error" }

    res.entries["ok"] = .bool(false)
    res.entries["err"] = .nat(CodagError(
      "graphql_error", "CodagSDK: graphql: " + msg, nil))
    res.entries["graphql"] = .list(errors)

    return res
  }


  // ActionEnvelope returns a ActionEnvelope entity bound to this client.
  // Idiomatic usage: try client.ActionEnvelope().list(nil) or
  // try client.ActionEnvelope().load(vm(("id", .string("..."))), nil).
  public func ActionEnvelope(_ entopts: VMap? = nil) -> CodagEntityBase {
    return ActionEnvelopeEntity(self, entopts)
  }

  // Breakdown returns a Breakdown entity bound to this client.
  // Idiomatic usage: try client.Breakdown().list(nil) or
  // try client.Breakdown().load(vm(("id", .string("..."))), nil).
  public func Breakdown(_ entopts: VMap? = nil) -> CodagEntityBase {
    return BreakdownEntity(self, entopts)
  }

  // Health returns a Health entity bound to this client.
  // Idiomatic usage: try client.Health().list(nil) or
  // try client.Health().load(vm(("id", .string("..."))), nil).
  public func Health(_ entopts: VMap? = nil) -> CodagEntityBase {
    return HealthEntity(self, entopts)
  }

  // MetricsBatch returns a MetricsBatch entity bound to this client.
  // Idiomatic usage: try client.MetricsBatch().list(nil) or
  // try client.MetricsBatch().load(vm(("id", .string("..."))), nil).
  public func MetricsBatch(_ entopts: VMap? = nil) -> CodagEntityBase {
    return MetricsBatchEntity(self, entopts)
  }

  // ModelPrice returns a ModelPrice entity bound to this client.
  // Idiomatic usage: try client.ModelPrice().list(nil) or
  // try client.ModelPrice().load(vm(("id", .string("..."))), nil).
  public func ModelPrice(_ entopts: VMap? = nil) -> CodagEntityBase {
    return ModelPriceEntity(self, entopts)
  }

  // Reliability returns a Reliability entity bound to this client.
  // Idiomatic usage: try client.Reliability().list(nil) or
  // try client.Reliability().load(vm(("id", .string("..."))), nil).
  public func Reliability(_ entopts: VMap? = nil) -> CodagEntityBase {
    return ReliabilityEntity(self, entopts)
  }

  // Report returns a Report entity bound to this client.
  // Idiomatic usage: try client.Report().list(nil) or
  // try client.Report().load(vm(("id", .string("..."))), nil).
  public func Report(_ entopts: VMap? = nil) -> CodagEntityBase {
    return ReportEntity(self, entopts)
  }

  // Status returns a Status entity bound to this client.
  // Idiomatic usage: try client.Status().list(nil) or
  // try client.Status().load(vm(("id", .string("..."))), nil).
  public func Status(_ entopts: VMap? = nil) -> CodagEntityBase {
    return StatusEntity(self, entopts)
  }

  // Timeseries returns a Timeseries entity bound to this client.
  // Idiomatic usage: try client.Timeseries().list(nil) or
  // try client.Timeseries().load(vm(("id", .string("..."))), nil).
  public func Timeseries(_ entopts: VMap? = nil) -> CodagEntityBase {
    return TimeseriesEntity(self, entopts)
  }

  // UsageSummary returns a UsageSummary entity bound to this client.
  // Idiomatic usage: try client.UsageSummary().list(nil) or
  // try client.UsageSummary().load(vm(("id", .string("..."))), nil).
  public func UsageSummary(_ entopts: VMap? = nil) -> CodagEntityBase {
    return UsageSummaryEntity(self, entopts)
  }

  // WorkspacePolicy returns a WorkspacePolicy entity bound to this client.
  // Idiomatic usage: try client.WorkspacePolicy().list(nil) or
  // try client.WorkspacePolicy().load(vm(("id", .string("..."))), nil).
  public func WorkspacePolicy(_ entopts: VMap? = nil) -> CodagEntityBase {
    return WorkspacePolicyEntity(self, entopts)
  }


  public static func testSDK(_ testoptsIn: CodagSdk.VMap?, _ sdkoptsIn: CodagSdk.VMap?) -> CodagSDK {
    let sdkopts = clone(.map(sdkoptsIn ?? CodagSdk.VMap())).asMap ?? CodagSdk.VMap()

    let testopts = clone(.map(testoptsIn ?? CodagSdk.VMap())).asMap ?? CodagSdk.VMap()
    testopts.entries["active"] = .bool(true)

    _ = try? setpath(.map(sdkopts), jtp("feature", "test"), .map(testopts))

    let sdk = CodagSDK(sdkopts)
    sdk.mode = "test"
    return sdk
  }
}

// The client holds the credential in its options. Its default prints name
// it and nothing more, and its mirror - which `dump` and a structured
// logger walk, private stored properties included - shows only the mode
// and the feature names.
extension CodagSDK: CustomStringConvertible, CustomDebugStringConvertible, CustomReflectable {
  public var description: Swift.String { "CodagSDK" }
  public var debugDescription: Swift.String { "CodagSDK(mode: " + mode + ")" }
  public var customMirror: Swift.Mirror {
    Swift.Mirror(self, children: ["mode": mode, "features": features.map { $0.getName() }])
  }
}
