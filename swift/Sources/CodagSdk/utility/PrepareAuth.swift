// Codag SDK utility: prepareAuth - place the API credential.
//
// GENERATED, not templated: WHERE the credential goes - header, query or
// cookie, and under what name - is a fact about THIS API, and tm/ can only
// hold one answer. Extracted from utility/Prepare.swift, which keeps the
// seven prepare* functions that do not depend on the model. Bound by
// utility/Register.swift (`u.prepareAuth = prepareAuthUtil`) exactly as
// before: same module, same internal symbol, no import needed.
//
// See cmp/swift/PrepareAuth_swift.ts.

import Foundation

private let headerAuth = "authorization"
private let optionApikey = "apikey"
private let notFound = "__NOTFOUND__"

// The client's auth.name option, when set, replaces the name the API declares.
private func prepareAuthName(_ options: VMap) -> String {
  if let name = gpath(options, "auth", "name").asString, name != "" {
    return name.lowercased()
  }
  return headerAuth
}

// A header the caller set under the scheme's name in another case is not
// cleared, and goes out.
private func ownSpelled(_ headers: VMap?, _ options: VMap) -> Bool {
  let named = [headerAuth.lowercased(), prepareAuthName(options)]
  return headers?.entries.keys.contains { named.contains($0.lowercased()) } ?? false
}

// Whether a credential went onto this request under the scheme's name, kept on
// the call's context for the error a 401 or 403 becomes. None where the secrets
// feature places the credential, later and perhaps on another thread.
private func credentialMark(_ ctx: Context, _ options: VMap, _ sent: Bool) {
  if secretsActive(options) {
    return
  }
  if !sent && ownSpelled(ctx.spec?.headers, options) {
    return
  }
  if sent {
    ctx.out["credential"] = VMap([("sent", .bool(true))])
    return
  }
  var needs = gpath(options, "__derived__", "scheme", "needs")
  if case .list = needs {} else { needs = gp(ctx.config, "needs") }
  var copied: [Value] = []
  if case .list(let listed) = needs { copied = listed.items }
  let unset = copied.filter { need in
    guard let value = gp(options, need.asString ?? "").asString else { return true }
    return value.isEmpty
  }
  ctx.out["credential"] = VMap([
    ("sent", .bool(false)),
    ("off", .bool(isNil(gp(options, "auth")))),
    ("needs", .list(VList(copied))),
    ("unset", .list(VList(unset))),
  ])
}

func prepareAuthUtil(_ ctx: Context) throws -> Spec {
  guard let spec = ctx.spec else {
    throw ctx.makeError("auth_no_spec", "Expected context spec property to be defined.")
  }

  let headers = spec.headers
  let options = ctx.client!.optionsMap()

  // A call passing the credential header as an argument its operation
  // declares sends that value, under the declared or the run-time name.
  let declared = prepareAuthName(options)
  let own = callArgs(ctx, "header").filter { arg in
    let wire = arg.wire.lowercased()
    return !isNil(arg.val) && (wire == headerAuth.lowercased() || wire == declared)
  }
  if !own.isEmpty {
    // A redirect to another origin drops what the registry knows.
    for arg in own { ctx.utility!.cleanAdd(ctx, .string(stringify(arg.val))) }
    credentialMark(ctx, options, true)
    return spec
  }

  // Public APIs that need no auth omit the options.auth block entirely.
  let auth = getprop(.map(options), .string("auth"))
  if isNil(auth) {
    headers.entries.removeValue(forKey: headerAuth)
    credentialMark(ctx, options, false)
    return spec
  }

  let name = prepareAuthName(options)

  // A credential left under the declared name would travel beside the renamed one.
  if name != headerAuth {
    headers.entries.removeValue(forKey: headerAuth)
  }

  let apikey = getprop(.map(options), .string(optionApikey), .string(notFound))

  var skip = isNil(apikey)
  if let apikeyStr = apikey.asString, apikeyStr == notFound || apikeyStr == "" {
    skip = true
  }

  if skip {
    headers.entries.removeValue(forKey: name)
  } else {
    var authPrefix = ""
    if let ap = gpath(options, "auth", "prefix").asString { authPrefix = ap }
    let apikeyVal = apikey.asString ?? ""
    // Empty prefix (raw apiKey credential) must not add a leading space.
    headers.entries[name] = .string(authPrefix == "" ? apikeyVal : authPrefix + " " + apikeyVal)
  }

  credentialMark(ctx, options, !skip)
  return spec
}
