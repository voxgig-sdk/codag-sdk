# Codag Swift SDK



The Swift SDK for the Codag API — an entity-oriented client following idiomatic Swift conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `client.ActionEnvelope()` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to Swift Package Manager. The generated SDK
is a dependency-free SwiftPM package (Foundation only, plus the vendored
Voxgig Struct port). Depend on it from the GitHub release tag
(`swift/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/codag-sdk/tags)) by adding it to
your `Package.swift`:

```swift
dependencies: [
    // From the git release tag:
    .package(url: "https://github.com/voxgig-sdk/codag-sdk", exact: "0.0.1"),
],
```

Or build from a source checkout with SwiftPM:

```bash
cd swift && swift build
```


### On Windows

The Makefile's `publish` recipe runs Unix shell commands: on Windows, run
it from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the Codag Agent Cost API SDK for Swift to this project.
Install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. Its test client is `CodagSDK.testSDK(nil, nil)`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client.

### 1. Create a client

```swift
import CodagSdk
import Foundation

let options = VMap()
options.entries["apikey"] = .string(
    ProcessInfo.processInfo.environment["CODAG_APIKEY"] ?? "")
let client = CodagSDK(options)
```

### 2. Create

```swift
// Create — returns the ENTITY (call data() for the record)
let created = try client.ActionEnvelope().create(VMap([("id", .string("example_id")), ("kind", .string("example_kind")), ("result", .string("example_result")), ("tool", .map(VMap()))]), nil)

```


## Error handling

Entity operations throw on failure, so call them with `try` inside `do` / `catch`:

```swift
do {
    let timeseries = try client.Timeseries().load(nil, nil)
    if let timeseriesEntity = timeseries.asNative as? Entity {
        print(timeseriesEntity.data())
    }
}
catch {
    print("load failed: \(error)")
}
```

An operation answered `401` or `403` fails with the code
`request_status` and that status. Where the client put no credential on
the request and its `apikey` option is not set, the message ends by saying
so:
`request: 401: Unauthorized: the apikey option is not set`.
With auth switched off, it ends `auth is switched off for this client`
instead. The ending states a fact about the client's options, not about
what reached the server, so a credential added another way, such as
another header, a cookie, a hook or the caller's own transport, does not
change it. A request gets neither ending where the client put a credential
on it, from its options or from a header the call passed, or where it
carries a header the caller set in the `headers` option under the
scheme's own header name.
Nor does a client whose `secrets` feature is active, since the feature
places its credential after the step that decides the ending.

`direct()` does **not** throw — it
returns the result map. Branch on `ok`; on failure `status` holds the HTTP
status (for error responses) and `err` holds a transport error:

```swift
let result = client.direct(VMap([
    ("path", .string("/api/resource/{id}")),
    ("method", .string("GET")),
    ("params", .map([("id", .string("example_id"))])),
]))

if result.entries["ok"] != .bool(true) {
    print("request failed:", result.entries["status"] ?? .noval, result.entries["err"] ?? .noval)
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```swift
let result = client.direct(VMap([
    ("path", .string("/api/resource/{id}")),
    ("method", .string("GET")),
    ("params", .map([("id", .string("example"))])),
]))

if result.entries["ok"] == .bool(true) {
    print(result.entries["status"] ?? .noval)  // 200
    print(result.entries["data"] ?? .noval)     // response body
}
else {
    // A non-2xx response carries status + data (the error body); a
    // transport-level failure carries err instead. Only one is present, so
    // an absent key simply reads as .noval.
    print(result.entries["status"] ?? .noval, result.entries["err"] ?? .noval)
}
```

### Prepare a request without sending it

```swift
// prepare() returns the fetch definition and throws on error.
let fetchdef = try client.prepare(VMap([
    ("path", .string("/api/resource/{id}")),
    ("method", .string("GET")),
    ("params", .map([("id", .string("example"))])),
]))

print(fetchdef.entries["url"] ?? .noval)
print(fetchdef.entries["method"] ?? .noval)
print(fetchdef.entries["headers"] ?? .noval)
```

### Use test mode

Create a mock client for unit testing — no server required:

```swift
let client = CodagSDK.testSDK(nil, nil)

// Entity ops return the entity, wrapped in a Value; they throw on error.
let timeseries = try client.Timeseries().load(nil, nil)
// data() reads the entity's mock record
if let timeseriesEntity = timeseries.asNative as? Entity {
    print(timeseriesEntity.data())
}
```

### Use a custom fetch function

Replace the HTTP transport with your own `SystemFetch` closure:

```swift
let fetch: SystemFetch = { url, _ in
    let m = VMap()
    m.entries["status"] = .int(200)
    m.entries["statusText"] = .string("OK")
    m.entries["headers"] = .map(VMap())
    m.entries["json"] = .nat({ () -> Value in .map(VMap([("id", .string("mock01"))])) } as NativeCall0)
    return .map(m)
}

let system = VMap()
system.entries["fetch"] = .nat(fetch)
let options = VMap()
options.entries["base"] = .string("http://localhost:8080")
options.entries["system"] = .map(system)
let client = CodagSDK(options)
```

### Run the test suite

The generated suite runs offline, against the mock transport. This SDK
has no live tests.

```bash
cd swift && make test
```


## Reference

### CodagSDK

```swift
let client = CodagSDK(options)
```

Creates a new SDK client. `options` is a `VMap` of `Value`.

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | string | The API key the client authenticates with. |
| `auth` | map | How the client sends its credential, set key by key in the rows that follow it. Null sends no credential, even where one is set. |
| `auth.basic` | boolean | Whether the API key is sent as an HTTP Basic credential. |
| `auth.in` | string | Where the credential is sent: `header`, `query` or `cookie`. Empty is the header. |
| `auth.name` | string | The header, query parameter or cookie that carries the credential. Empty is the name the API declares. |
| `auth.prefix` | string | The scheme word sent before the credential, such as `Bearer`. Empty sends the credential alone. |
| `base` | string | The base URL every request path is joined to. |
| `prefix` | string | A path added before every request path. |
| `server` | string \| map \| nil | The name of a declared server, or values for the variables in the base URL keyed by variable name. A non-empty base URL option wins. |
| `suffix` | string | A path added after every request path. |
| `headers` | map | Headers sent with every request, keyed by header name. |
| `params` | map | Default values for path and query parameters, keyed by parameter name. A value given on the call or the entity wins, and an operation never receives a parameter it does not declare. |
| `maxBuffer` | number \| nil | The most bytes a response body read into memory may hold. Unset, the client allows 16 MiB. |
| `system.fetch` | any | A transport function the client sends every request through, in place of its own. |
| `test.active` | boolean | Whether the client is in test mode. |
| `test.entity` | map | Test-mode settings, keyed by entity name. |
| `tls.ca` | string | A PEM certificate authority, trusted in place of the system's. |
| `tls.fingerprint` | string | The SHA-256 fingerprint of the one server certificate to trust. |
| `allow.method` | string | The HTTP methods the client may send, comma-separated. |
| `allow.op` | string | The operations the client may call, comma-separated, each an operation key such as `load` or `<entity>.<op>`. |
| `clean.active` | boolean | Whether the client masks credentials in everything it emits. |
| `clean.hint` | string | How many trailing characters of a masked value stay visible. |
| `clean.keys` | string | Field names whose values are masked, comma-separated, matched by containment ignoring case, `-` and `_`. |
| `clean.mask` | string | The text that replaces a masked value. |
| `clean.min` | string | The length of the shortest value the client registers for masking. |
| `clean.values` | string | Further values to mask wherever they appear, comma-separated. |
| `entity` | map | Settings per entity, keyed by entity name. |
| `extend` | any | Feature instances to add to the client, beside those its options switch on. |
| `feature` | map | Settings per feature, keyed by feature name. Each feature lists its own options. |
| `utility` | map | Utilities to use in place of the client's own, keyed by utility name. |

### testSDK

```swift
let client = CodagSDK.testSDK(testopts, sdkopts)
```

Creates a test-mode client with mock transport. Both arguments may be `nil`.

### CodagSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `optionsMap` | `() -> VMap` | Deep copy of current SDK options. |
| `getUtility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) throws -> VMap` | Build an HTTP request definition without sending. Throws on error. |
| `direct` | `(fetchargs) -> VMap` | Build and send an HTTP request. Returns a result map (branch on `ok`). |
| `ActionEnvelope` | `(entopts) -> CodagEntityBase` | Create an ActionEnvelope entity instance. |
| `Breakdown` | `(entopts) -> CodagEntityBase` | Create a Breakdown entity instance. |
| `Health` | `(entopts) -> CodagEntityBase` | Create a Health entity instance. |
| `MetricsBatch` | `(entopts) -> CodagEntityBase` | Create a MetricsBatch entity instance. |
| `ModelPrice` | `(entopts) -> CodagEntityBase` | Create a ModelPrice entity instance. |
| `Reliability` | `(entopts) -> CodagEntityBase` | Create a Reliability entity instance. |
| `Report` | `(entopts) -> CodagEntityBase` | Create a Report entity instance. |
| `Status` | `(entopts) -> CodagEntityBase` | Create a Status entity instance. |
| `Timeseries` | `(entopts) -> CodagEntityBase` | Create a Timeseries entity instance. |
| `UsageSummary` | `(entopts) -> CodagEntityBase` | Create an UsageSummary entity instance. |
| `WorkspacePolicy` | `(entopts) -> CodagEntityBase` | Create a WorkspacePolicy entity instance. |

### Entity interface

Each entity has only the operations its model declares; see its section below.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) throws -> Value` | Load a single entity by match criteria, and return it. Throws on error. |
| `list` | `(reqmatch, ctrl) throws -> Value` | List entities matching the criteria, one per record. Throws on error. |
| `create` | `(reqdata, ctrl) throws -> Value` | Create a new entity, and return it. Throws on error. |
| `update` | `(reqdata, ctrl) throws -> Value` | Update an existing entity, and return it. Throws on error. |
| `data` | `(newdata?) -> Value` | Get or set entity data. |
| `matchv` | `(newmatch?) -> Value` | Get or set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `getName` | `() -> String` | Return the entity name. |

### Result shape

Entity operations return the entity, and `list` a `Value` list of entities,
one per record; each entity comes wrapped in a native `Value`, which
`asNative as? Entity` unwraps, and its `data()` reads the record. They
throw on error, so wrap calls in `do`/`catch` to handle failures.

The `direct()` escape hatch never throws — it returns a result `VMap` you
branch on via `result.entries["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `Bool` | `true` if the HTTP status is 2xx. |
| `status` | `Int` | HTTP status code. |
| `headers` | `VMap` | Response headers. |
| `data` | `Value` | Parsed JSON response body. |
| `text` | `String` | Response body as received, before parsing. |

`text` is empty when the response has no body, and absent when the body is
bytes rather than text or the client is in test mode.
On error, `ok` is `false` and `err` contains the error value.

### Entities

#### ActionEnvelope

| Field | Description |
| --- | --- |
| `action_id` |  |
| `client_version` |  |
| `content` |  |
| `decision` |  |
| `harness` |  |
| `id` |  |
| `intent` |  |
| `kind` |  |
| `model` |  |
| `provider` |  |
| `reason` |  |
| `result` |  |
| `retrieval_handle` |  |
| `selectors` |  |
| `session_id` |  |
| `task` |  |
| `tool` |  |
| `usage` |  |

Operations: create.

API path: `/v1/actions/reduce`

#### Breakdown


Operations: load.

API path: `/v1/usage/breakdown`

#### Health


Operations: load.

API path: `/health`

#### MetricsBatch

| Field | Description |
| --- | --- |
| `accepted` |  |
| `events` |  |

Operations: create.

API path: `/v1/metrics/batch`

#### ModelPrice

| Field | Description |
| --- | --- |
| `as_of` |  |
| `cache_write_basis` |  |
| `cache_write_usd_per_mtok` |  |
| `cached_input_usd_per_mtok` |  |
| `input_usd_per_mtok` |  |
| `model_pattern` |  |
| `output_usd_per_mtok` |  |
| `price_valid_through` |  |
| `provider` |  |
| `source_url` |  |

Operations: list.

API path: `/v1/model-prices`

#### Reliability


Operations: load.

API path: `/v1/usage/reliability`

#### Report


Operations: load.

API path: `/v1/trials/report`

#### Status


Operations: load.

API path: `/v1/service/status`

#### Timeseries


Operations: load.

API path: `/v1/usage/timeseries`

#### UsageSummary

| Field | Description |
| --- | --- |
| `avoided_tokens` |  |
| `by_action` |  |
| `bytes_included` |  |
| `bytes_used` |  |
| `equivalent_savings_microusd` |  |
| `estimated_provider_spend_microusd` |  |
| `estimated_saved_microusd` |  |
| `observed_tokens` |  |
| `period_end` |  |
| `period_start` |  |
| `plan_tier` |  |

Operations: load.

API path: `/v1/usage/summary`

#### WorkspacePolicy

| Field | Description |
| --- | --- |
| `enabled_actions` |  |
| `mode` |  |
| `pinned_client_version` |  |
| `required_metrics` |  |

Operations: load, update.

API path: `/v1/workspace/policy`



## Entities


### ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

Create an instance: `let actionEnvelope = client.ActionEnvelope()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data, nil)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `action_id` | `String` |  |
| `client_version` | `String` |  |
| `content` | `String` |  |
| `decision` | `String` |  |
| `harness` | `String` |  |
| `id` | `String` |  |
| `intent` | `String` |  |
| `kind` | `String` |  |
| `model` | `String` |  |
| `provider` | `String` |  |
| `reason` | `String` |  |
| `result` | `String` |  |
| `retrieval_handle` | `String` |  |
| `selectors` | `[Value]` |  |
| `session_id` | `String` |  |
| `task` | `String` |  |
| `tool` | `VMap` |  |
| `usage` | `VMap` |  |

#### Example: Create

```swift
let actionEnvelope = try client.ActionEnvelope().create(VMap([
    ("id", .string("example_id")),  // String
    ("kind", .string("example_kind")),  // String
    ("result", .string("example_result")),  // String
    ("tool", .map(VMap()))  // VMap
]), nil)
```


### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Create an instance: `let breakdown = client.Breakdown()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let breakdown = try client.Breakdown().load(nil, nil)
```


### Health

Whether the API is up. Needs no key.

Create an instance: `let health = client.Health()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let health = try client.Health().load(nil, nil)
```


### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Create an instance: `let metricsBatch = client.MetricsBatch()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data, nil)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `accepted` | `Int` |  |
| `events` | `[Value]` |  |

#### Example: Create

```swift
let metricsBatch = try client.MetricsBatch().create(VMap([
    ("events", .list([]))  // [Value]
]), nil)
```


### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

Create an instance: `let modelPrice = client.ModelPrice()`

#### Operations

| Method | Description |
| --- | --- |
| `list(nil, nil)` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `as_of` | `String` |  |
| `cache_write_basis` | `String` |  |
| `cache_write_usd_per_mtok` | `Double` |  |
| `cached_input_usd_per_mtok` | `Double` |  |
| `input_usd_per_mtok` | `Double` |  |
| `model_pattern` | `String` |  |
| `output_usd_per_mtok` | `Double` |  |
| `price_valid_through` | `String` |  |
| `provider` | `String` |  |
| `source_url` | `String` |  |

#### Example: List

```swift
let modelPriceList = try client.ModelPrice().list(nil, nil)
```


### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

Create an instance: `let reliability = client.Reliability()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let reliability = try client.Reliability().load(nil, nil)
```


### Report

The savings report for the workspace's trial.

Create an instance: `let report = client.Report()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let report = try client.Report().load(nil, nil)
```


### Status

The release status of Codag's reducer and its optimizations.

Create an instance: `let status = client.Status()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let status = try client.Status().load(nil, nil)
```


### Timeseries

Usage and reliability as a series over time, for a window of days.

Create an instance: `let timeseries = client.Timeseries()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Example: Load

```swift
let timeseries = try client.Timeseries().load(nil, nil)
```


### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Create an instance: `let usageSummary = client.UsageSummary()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avoided_tokens` | `Int` |  |
| `by_action` | `VMap` |  |
| `bytes_included` | `Int` |  |
| `bytes_used` | `Int` |  |
| `equivalent_savings_microusd` | `VMap` |  |
| `estimated_provider_spend_microusd` | `Int` |  |
| `estimated_saved_microusd` | `Int` |  |
| `observed_tokens` | `Int` |  |
| `period_end` | `String` |  |
| `period_start` | `String` |  |
| `plan_tier` | `String` |  |

#### Example: Load

```swift
let usageSummary = try client.UsageSummary().load(nil, nil)
```


### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Create an instance: `let workspacePolicy = client.WorkspacePolicy()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, nil)` | Load a single entity by match criteria. |
| `update(data, nil)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `enabled_actions` | `[Value]` |  |
| `mode` | `String` |  |
| `pinned_client_version` | `String` |  |
| `required_metrics` | `Bool` |  |

#### Example: Load

```swift
let workspacePolicy = try client.WorkspacePolicy().load(nil, nil)
```

## Features

This SDK ships 9 optional features.
Each is **inactive until you switch it on**, so an SDK you have not
configured behaves exactly as if none of them existed, with no measurable overhead.

Activate a feature by name in the `feature` client option:

| Feature | What it does |
|---|---|
| [`debug`](#debug) | Debug capture |
| [`idempotency`](#idempotency) | Idempotency |
| [`metrics`](#metrics) | Metrics |
| [`paging`](#paging) | Paging |
| [`ratelimit`](#ratelimit) | Rate limiting |
| [`retry`](#retry) | Retry |
| [`secrets`](#secrets) | Secrets |
| [`test`](#test) | Test transport |
| [`timeout`](#timeout) | Timeout |

> **Order matters for `ratelimit`, `retry`, `secrets`, `timeout`.** These wrap the
> transport, so each one wraps whatever is already installed: the order you
> activate them in IS the nesting order. Activating them as an ordered list
> rather than a map is what fixes that order.

### debug

Debug capture.

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |
| `trace` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `onEntry` | function |

Set `feature.debug.active` to enable it, then override any of the options above.

### idempotency

Idempotency.

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

Set `feature.idempotency.active` to enable it, then override any of the options above.

### metrics

Metrics.

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `sink` | function |

Set `feature.metrics.active` to enable it, then override any of the options above.

### paging

Paging.

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `next` | `'auto'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

| Option | Type |
|---|---|
| `limit` | number |
| `ops` | list |

Set `feature.paging.active` to enable it, then override any of the options above.

### ratelimit

Rate limiting.

| Option | Default |
|---|---|
| `active` | `false` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `burst` | number |
| `now` | function |
| `sleep` | function |

Set `feature.ratelimit.active` to enable it, then override any of the options above.

`ratelimit` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### retry

Retry.

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

| Option | Type |
|---|---|
| `jitter` | boolean |
| `sleep` | function |

Set `feature.retry.active` to enable it, then override any of the options above.

`retry` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### secrets

Secrets.

| Option | Default |
|---|---|
| `active` | `false` |
| `cache` | `true` |
| `exchange` | `{active: false, clientid: '', clientsecret: '', grant: 'refresh_token', method: 'POST', path: 'auth/token', redirect: 'refuse', refresh: '', request: 'refresh_token', response: 'access_token', retries: 1, scope: '', statuses: [401], url: ''}` |
| `name` | `'apikey'` |
| `providers` | `[]` |

Set `feature.secrets.active` to enable it, then override any of the options above.

`secrets` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### test

Test transport.

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `binary` | map |
| `entity` | map |
| `net` | map |

Set `feature.test.active` to enable it, then override any of the options above.

### timeout

Timeout.

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

Set `feature.timeout.active` to enable it, then override any of the options above.

`timeout` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.


## Advanced

> The sections above cover everyday use. The material below explains the
> SDK's internals — useful when extending it with custom features, but not
> needed for normal use.

### The operation pipeline

Every entity operation follows a six-stage pipeline. Each stage fires a
feature hook before executing:

```
PrePoint → PreSpec → PreRequest → PreResponse → PreResult → PreDone
```

- **PrePoint**: Resolves which API endpoint to call based on the operation name and entity configuration.
- **PreSpec**: Builds the HTTP spec — URL, method, headers, body — from the resolved point and the caller's parameters.
- **PreRequest**: Sends the HTTP request. Features can intercept here to replace the transport.
- **PreResponse**: Parses the raw HTTP response.
- **PreResult**: Extracts the business data from the parsed response.
- **PreDone**: Final stage before returning to the caller. Entity state (match, data) is updated here.

If any stage errors, the pipeline short-circuits and the error surfaces
to the caller — see [Error handling](#error-handling) for how that looks
in this language.

### Features and hooks

Features are the extension mechanism. A feature is a Swift class extending `BaseFeature`
with hook methods named after pipeline stages (e.g. `prePoint`,
`preSpec`). Each method receives the context.

The SDK ships with built-in features:

- **DebugFeature**: Debug capture
- **IdempotencyFeature**: Idempotency
- **MetricsFeature**: Metrics
- **PagingFeature**: Paging
- **RatelimitFeature**: Rate limiting
- **RetryFeature**: Retry
- **SecretsFeature**: Secrets
- **TestFeature**: Test transport
- **TimeoutFeature**: Timeout

Features are initialized in order. Hooks fire in the order features
were added, so later features can override earlier ones.

### Data as loose values

The Swift SDK uses a loose object model — the vendored `Value` enum
(with `VMap` / `VList` wrappers) throughout — rather than a bespoke typed
struct per endpoint. This mirrors the dynamic nature of the API and keeps the
SDK flexible: no regeneration is needed when the API schema changes.

Use the `.asMap` / `.asList` / `.asString` accessors to safely coerce a
`Value` to a concrete Swift type (each returns `nil` on a type mismatch).
A `CodagTypes.swift` file of reference `struct` types is also
generated for editor documentation.

### Project structure

```
swift/
├── Package.swift                     -- SwiftPM manifest (zero runtime deps)
├── Sources/CodagSdk/
│   ├── core/                         -- Main client, config, entity base, error type
│   ├── entity/                       -- Generated entity clients
│   ├── feature/                      -- Feature implementations
│   ├── utility/                      -- Utility functions
│   └── Struct/                       -- Vendored Voxgig Struct port
└── Tests/CodagSdkTests/    -- Test suites (XCTest)
```

The main client class (`CodagSDK`, under `Sources/CodagSdk/core`)
exposes the entity accessors. Reference entity or utility types directly only
when needed. The SDK is dependency-free: JSON parsing is the vendored
`Struct/JSON.swift`, HTTP transport is Foundation's `URLSession`, and the
struct library is inlined under `Struct/`.

### Entity state

Entity instances are stateful. After a successful `load`, the entity
stores the returned data and match criteria internally.

```swift
let timeseries = client.Timeseries()
_ = try timeseries.load(nil, nil)

// timeseries.data() now returns the timeseries data from the last load
// timeseries.matchv() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for the operations each
entity declares.

`direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
