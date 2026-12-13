# Codag Swift SDK Reference

Complete API reference for the Codag Swift SDK.


## CodagSDK

### Constructor

```swift
import CodagSdk

let client = CodagSDK(options)
```

Create a new SDK client instance. `options` is a `VMap` of `Value`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `VMap` | SDK configuration options, listed under [Client options](#client-options). |

### Static Methods

#### `CodagSDK.testSDK(testopts, sdkopts)`

Create a test client with mock features active. Both arguments may be `nil`.

```swift
let client = CodagSDK.testSDK(nil, nil)
```


### Instance Methods

#### `ActionEnvelope(entopts)`

Create a new `ActionEnvelope` entity instance, typed as `CodagEntityBase`; a cast to
`ActionEnvelopeEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Breakdown(entopts)`

Create a new `Breakdown` entity instance, typed as `CodagEntityBase`; a cast to
`BreakdownEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Health(entopts)`

Create a new `Health` entity instance, typed as `CodagEntityBase`; a cast to
`HealthEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `MetricsBatch(entopts)`

Create a new `MetricsBatch` entity instance, typed as `CodagEntityBase`; a cast to
`MetricsBatchEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `ModelPrice(entopts)`

Create a new `ModelPrice` entity instance, typed as `CodagEntityBase`; a cast to
`ModelPriceEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Reliability(entopts)`

Create a new `Reliability` entity instance, typed as `CodagEntityBase`; a cast to
`ReliabilityEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Report(entopts)`

Create a new `Report` entity instance, typed as `CodagEntityBase`; a cast to
`ReportEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Status(entopts)`

Create a new `Status` entity instance, typed as `CodagEntityBase`; a cast to
`StatusEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Timeseries(entopts)`

Create a new `Timeseries` entity instance, typed as `CodagEntityBase`; a cast to
`TimeseriesEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `UsageSummary(entopts)`

Create a new `UsageSummary` entity instance, typed as `CodagEntityBase`; a cast to
`UsageSummaryEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `WorkspacePolicy(entopts)`

Create a new `WorkspacePolicy` entity instance, typed as `CodagEntityBase`; a cast to
`WorkspacePolicyEntity` reaches the methods only that class declares.
Pass `nil` for none. Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `optionsMap() -> VMap`

Return a deep copy of the current SDK options.

#### `getUtility() -> Utility`

Return a copy of the SDK utility object.

#### `direct(fetchargs) -> VMap`

Make a direct HTTP request to any API endpoint. Returns a result `VMap`
with `ok`, `status`, `headers`, `data`, and `text` (or `err` on failure).
This escape hatch never throws — branch on `result.entries["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `String` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `String` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `VMap` | Path parameter values. |
| `fetchargs["query"]` | `VMap` | Query string parameters. |
| `fetchargs["headers"]` | `VMap` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `Value` | Request body (maps are JSON-serialized). |

**Returns:** `VMap`

#### `prepare(fetchargs) throws -> VMap`

Prepare a fetch definition without sending. Returns the `fetchdef` and throws on error.


---

## ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

```swift
let actionEnvelope = client.ActionEnvelope()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action_id` | `String` | Yes |  |
| `client_version` | `String` | No |  |
| `content` | `String` | No |  |
| `decision` | `String` | Yes |  |
| `harness` | `String` | No |  |
| `id` | `String` | No |  |
| `intent` | `String` | No |  |
| `kind` | `String` | Yes |  |
| `model` | `String` | No |  |
| `provider` | `String` | No |  |
| `reason` | `String` | No |  |
| `result` | `String` | No |  |
| `retrieval_handle` | `String` | No |  |
| `selectors` | `[Value]` | Yes |  |
| `session_id` | `String` | No |  |
| `task` | `String` | No |  |
| `tool` | `VMap` | No |  |
| `usage` | `VMap` | Yes |  |

### Field Usage by Operation

| Field | create |
| --- | --- |
| `action_id` | - |
| `client_version` | - |
| `content` | - |
| `decision` | - |
| `harness` | - |
| `id` | Yes |
| `intent` | - |
| `kind` | - |
| `model` | - |
| `provider` | - |
| `reason` | - |
| `result` | Yes |
| `retrieval_handle` | - |
| `selectors` | - |
| `session_id` | - |
| `task` | - |
| `tool` | Yes |
| `usage` | - |

### Operations

#### `create(reqdata, ctrl) throws -> Value`

Create a new entity with the given data. Returns the created entity and throws on error.

```swift
let result = try client.ActionEnvelope().create(VMap([
    ("id", .string("example_id")),  // String
    ("kind", .string("example_kind")),  // String
    ("result", .string("example_result")),  // String
    ("tool", .map(VMap()))  // VMap
]), nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `ActionEnvelope` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

```swift
let breakdown = client.Breakdown()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Breakdown().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Breakdown` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Health

Whether the API is up. Needs no key.

```swift
let health = client.Health()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Health().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Health` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

```swift
let metricsBatch = client.MetricsBatch()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accepted` | `Int` | Yes |  |
| `events` | `[Value]` | No |  |

### Field Usage by Operation

| Field | create |
| --- | --- |
| `accepted` | - |
| `events` | Yes |

### Operations

#### `create(reqdata, ctrl) throws -> Value`

Create a new entity with the given data. Returns the created entity and throws on error.

```swift
let result = try client.MetricsBatch().create(VMap([
    ("events", .list([]))  // [Value]
]), nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `MetricsBatch` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

```swift
let modelPrice = client.ModelPrice()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `as_of` | `String` | Yes |  |
| `cache_write_basis` | `String` | No |  |
| `cache_write_usd_per_mtok` | `Double` | Yes |  |
| `cached_input_usd_per_mtok` | `Double` | Yes |  |
| `input_usd_per_mtok` | `Double` | Yes |  |
| `model_pattern` | `String` | Yes |  |
| `output_usd_per_mtok` | `Double` | Yes |  |
| `price_valid_through` | `String` | No |  |
| `provider` | `String` | Yes |  |
| `source_url` | `String` | No |  |

### Operations

#### `list(reqmatch, ctrl) throws -> Value`

List entities matching the given criteria. The match is optional — call `list(nil, nil)` to list all records. Returns a `Value` list of entities, one per record, and throws on error.

```swift
let results = try client.ModelPrice().list(nil, nil)
for item in results.asList?.items ?? [] {
    if let entity = item.asNative as? Entity {
        print(entity.data())
    }
}
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `ModelPrice` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

```swift
let reliability = client.Reliability()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Reliability().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Reliability` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Report

The savings report for the workspace's trial.

```swift
let report = client.Report()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Report().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Report` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Status

The release status of Codag's reducer and its optimizations.

```swift
let status = client.Status()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Status().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Status` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Timeseries

Usage and reliability as a series over time, for a window of days.

```swift
let timeseries = client.Timeseries()
```

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.Timeseries().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `Timeseries` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

```swift
let usageSummary = client.UsageSummary()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avoided_tokens` | `Int` | Yes |  |
| `by_action` | `VMap` | Yes |  |
| `bytes_included` | `Int` | Yes |  |
| `bytes_used` | `Int` | Yes |  |
| `equivalent_savings_microusd` | `VMap` | Yes |  |
| `estimated_provider_spend_microusd` | `Int` | Yes |  |
| `estimated_saved_microusd` | `Int` | Yes |  |
| `observed_tokens` | `Int` | Yes |  |
| `period_end` | `String` | Yes |  |
| `period_start` | `String` | Yes |  |
| `plan_tier` | `String` | Yes |  |

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.UsageSummary().load(nil, nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `UsageSummary` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

```swift
let workspacePolicy = client.WorkspacePolicy()
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled_actions` | `[Value]` | Yes |  |
| `mode` | `String` | Yes |  |
| `pinned_client_version` | `String` | No |  |
| `required_metrics` | `Bool` | Yes |  |

### Operations

#### `load(reqmatch, ctrl) throws -> Value`

Load a single entity matching the given criteria. Returns the entity, whose record `data()` reads, as a native `Value` that `asNative as? Entity` unwraps, and throws on error.

```swift
let result = try client.WorkspacePolicy().load(nil, nil)
```

#### `update(reqdata, ctrl) throws -> Value`

Update an existing entity. Returns the updated entity and throws on error.

```swift
let result = try client.WorkspacePolicy().update(VMap([
]), nil)
```

### Common Methods

#### `data(newdata?) -> Value`

Get or set the entity data.

#### `matchv(newmatch?) -> Value`

Get or set the entity match criteria.

#### `make() -> Entity`

Create a new `WorkspacePolicy` entity instance with the same options.

#### `getName() -> String`

Return the entity name.


---

## Client options

A client takes these options when it is created. Where you leave one out, it
starts from the default shown: the SDK's own configuration where it sets one,
else the option schema's. The rows run by concern, from the credential to the
code a caller supplies, and by name within each.
A dotted name is a key inside a block, so `auth.basic` is the
`basic` key of `auth`.
A credential's default is never printed.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `apikey` | string | none | The API key the client authenticates with. |
| `auth` | map | `{basic: false, in: '', name: '', prefix: 'Bearer', scheme: ''}` | How the client sends its credential, set key by key in the rows that follow it. Null sends no credential, even where one is set. |
| `auth.basic` | boolean | `false` | Whether the API key is sent as an HTTP Basic credential. |
| `auth.in` | string | `''` | Where the credential is sent: `header`, `query` or `cookie`. Empty is the header. |
| `auth.name` | string | `''` | The header, query parameter or cookie that carries the credential. Empty is the name the API declares. |
| `auth.prefix` | string | `'Bearer'` | The scheme word sent before the credential, such as `Bearer`. Empty sends the credential alone. |
| `base` | string | `'https://api.codag.ai'` | The base URL every request path is joined to. |
| `prefix` | string | `''` | A path added before every request path. |
| `server` | string \| map \| nil | none | The name of a declared server, or values for the variables in the base URL keyed by variable name. A non-empty base URL option wins. |
| `suffix` | string | `''` | A path added after every request path. |
| `headers` | map | `{content-type: 'application/json'}` | Headers sent with every request, keyed by header name. |
| `params` | map | none | Default values for path and query parameters, keyed by parameter name. A value given on the call or the entity wins, and an operation never receives a parameter it does not declare. |
| `maxBuffer` | number \| nil | none | The most bytes a response body read into memory may hold. Unset, the client allows 16 MiB. |
| `system.fetch` | any | none | A transport function the client sends every request through, in place of its own. |
| `test.active` | boolean | `false` | Whether the client is in test mode. |
| `test.entity` | map | none | Test-mode settings, keyed by entity name. |
| `tls.ca` | string | `''` | A PEM certificate authority, trusted in place of the system's. |
| `tls.fingerprint` | string | `''` | The SHA-256 fingerprint of the one server certificate to trust. |
| `allow.method` | string | `'GET,PUT,POST,PATCH,DELETE,OPTIONS'` | The HTTP methods the client may send, comma-separated. |
| `allow.op` | string | `'create,update,patch,load,list,remove,command,direct,graphql'` | The operations the client may call, comma-separated, each an operation key such as `load` or `<entity>.<op>`. |
| `clean.active` | boolean | `true` | Whether the client masks credentials in everything it emits. |
| `clean.hint` | string | `'0'` | How many trailing characters of a masked value stay visible. |
| `clean.keys` | string | `'key,secret,token,refresh,password,passwd,authorization,cookie,credential,signature'` | Field names whose values are masked, comma-separated, matched by containment ignoring case, `-` and `_`. |
| `clean.mask` | string | `'[redacted]'` | The text that replaces a masked value. |
| `clean.min` | string | `'4'` | The length of the shortest value the client registers for masking. |
| `clean.values` | string | `''` | Further values to mask wherever they appear, comma-separated. |
| `entity` | map | none | Settings per entity, keyed by entity name. |
| `extend` | any | none | Feature instances to add to the client, beside those its options switch on. |
| `feature` | map | none | Settings per feature, keyed by feature name. Each feature lists its own options. |
| `utility` | map | none | Utilities to use in place of the client's own, keyed by utility name. |


---

## Features

| Feature | Version | Description |
| --- | --- | --- |
| `debug` | 0.0.1 | Debug capture |
| `idempotency` | 0.0.1 | Idempotency |
| `metrics` | 0.0.1 | Metrics |
| `paging` | 0.0.1 | Paging |
| `ratelimit` | 0.0.1 | Rate limiting |
| `retry` | 0.0.1 | Retry |
| `secrets` | 0.1.0 | Secrets |
| `test` | 0.0.1 | Test transport |
| `timeout` | 0.0.1 | Timeout |


Features are activated via the `feature` option:

```swift
let feature = VMap()
feature.entries["debug"] = .map([("active", .bool(true))])
feature.entries["idempotency"] = .map([("active", .bool(true))])
feature.entries["metrics"] = .map([("active", .bool(true))])
feature.entries["paging"] = .map([("active", .bool(true))])
feature.entries["ratelimit"] = .map([("active", .bool(true))])
feature.entries["retry"] = .map([("active", .bool(true))])
feature.entries["secrets"] = .map([("active", .bool(true))])
feature.entries["test"] = .map([("active", .bool(true))])
feature.entries["timeout"] = .map([("active", .bool(true))])
let options = VMap()
options.entries["feature"] = .map(feature)
let client = CodagSDK(options)
```


### Configuring features

Each feature is inactive until switched on, and an SDK with no feature
configured does no feature work at all.
Every option below keeps its default unless you name it.

The array form of `feature` is significant: several features wrap the
transport, and the order you list them in is the order they nest.

#### Ordering

`ratelimit`, `retry`, `secrets`, `timeout` wrap the transport. Each
wraps whatever is already installed, so **activation order is nesting order**:
a feature activated later sits OUTSIDE one activated earlier, and sees the call
first.

That decides behaviour, not just sequence: a feature that short-circuits the
call stops every feature nested inside it from
ever seeing that call.

`debug`, `idempotency`, `metrics`, `paging` attach to pipeline hooks
rather than the transport, so their order does not affect what they observe.

#### `debug`

Debug capture.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.debug.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `idempotency`

Idempotency.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.idempotency.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `metrics`

Metrics.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `sink` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.metrics.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `paging`

Paging.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.paging.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `ratelimit`

Rate limiting.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `burst` | number |
| `now` | function |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.ratelimit.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `retry`

Retry.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.retry.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `secrets`

Secrets.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `cache` | `true` |
| `exchange` | `{active: false, clientid: '', clientsecret: '', grant: 'refresh_token', method: 'POST', path: 'auth/token', redirect: 'refuse', refresh: '', request: 'refresh_token', response: 'access_token', retries: 1, scope: '', statuses: [401], url: ''}` |
| `name` | `'apikey'` |
| `providers` | `[]` |

**Usage**

Set `feature.secrets.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `test`

Test transport.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `binary` | map |
| `entity` | map |
| `net` | map |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.test.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Installs the BASE transport that the wrapping features wrap, so it must be
  activated before them.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `timeout`

Timeout.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.timeout.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

