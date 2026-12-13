# Codag C# SDK Reference

Complete API reference for the Codag C# SDK.


## CodagSDK

### Constructor

```csharp
using CodagSdk;
using Voxgig.Struct;

var client = new CodagSDK(options);
```

Create a new SDK client instance. `options` is a
`Dictionary<string, object?>`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `options` | `Dictionary` | SDK configuration options, listed under [Client options](#client-options). |

### Static Methods

#### `CodagSDK.TestSDK(testopts = null, sdkopts = null)`

Create a test client with mock features active. Both arguments may be `null`.

```csharp
var client = CodagSDK.TestSDK(null, null);
```


### Instance Methods

#### `ActionEnvelope(entopts = null)`

Create a new `ActionEnvelope` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Breakdown(entopts = null)`

Create a new `Breakdown` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Health(entopts = null)`

Create a new `Health` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `MetricsBatch(entopts = null)`

Create a new `MetricsBatch` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `ModelPrice(entopts = null)`

Create a new `ModelPrice` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Reliability(entopts = null)`

Create a new `Reliability` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Report(entopts = null)`

Create a new `Report` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Status(entopts = null)`

Create a new `Status` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Timeseries(entopts = null)`

Create a new `Timeseries` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `UsageSummary(entopts = null)`

Create a new `UsageSummary` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `WorkspacePolicy(entopts = null)`

Create a new `WorkspacePolicy` entity instance (returns
`CodagEntityBase`). Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `OptionsMap() -> Dictionary`

Return a deep copy of the current SDK options.

#### `GetUtility() -> Utility`

Return a copy of the SDK utility object.

#### `Direct(fetchargs = null) -> Dictionary`

Make a direct HTTP request to any API endpoint. Returns a result
`Dictionary<string, object?>` with `ok`, `status`, `headers`, `data`, and `text`
(or `err` on failure). This escape hatch never raises — branch on
`result["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `fetchargs["path"]` | `string` | URL path with optional `{param}` placeholders. |
| `fetchargs["method"]` | `string` | HTTP method (default: `"GET"`). |
| `fetchargs["params"]` | `Dictionary` | Path parameter values. |
| `fetchargs["query"]` | `Dictionary` | Query string parameters. |
| `fetchargs["headers"]` | `Dictionary` | Request headers (merged with defaults). |
| `fetchargs["body"]` | `object?` | Request body (dictionaries are JSON-serialized). |

**Returns:** `Dictionary<string, object?>`

#### `Prepare(fetchargs = null) -> Dictionary`

Prepare a fetch definition without sending. Returns the `fetchdef` and raises on error.


---

## ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

```csharp
var actionEnvelope = client.ActionEnvelope();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action_id` | `string` | Yes |  |
| `client_version` | `string` | No |  |
| `content` | `string` | No |  |
| `decision` | `string` | Yes |  |
| `harness` | `string` | No |  |
| `id` | `string` | No |  |
| `intent` | `string` | No |  |
| `kind` | `string` | Yes |  |
| `model` | `string` | No |  |
| `provider` | `string` | No |  |
| `reason` | `string` | No |  |
| `result` | `string` | No |  |
| `retrieval_handle` | `string` | No |  |
| `selectors` | `List<object?>` | Yes |  |
| `session_id` | `string` | No |  |
| `task` | `string` | No |  |
| `tool` | `Dictionary<string, object?>` | No |  |
| `usage` | `Dictionary<string, object?>` | Yes |  |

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

#### `Create(reqdata, ctrl = null) -> object?`

Create a new entity with the given data. Returns the created entity and raises on error.

```csharp
var result = client.ActionEnvelope().Create(new Dictionary<string, object?>
{
    ["id"] = "example_id",  // string
    ["kind"] = "example_kind",  // string
    ["result"] = "example_result",  // string
    ["tool"] = new Dictionary<string, object?>(),  // Dictionary<string, object?>
});
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `ActionEnvelope` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

```csharp
var breakdown = client.Breakdown();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Breakdown().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Breakdown` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Health

Whether the API is up. Needs no key.

```csharp
var health = client.Health();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Health().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Health` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

```csharp
var metricsBatch = client.MetricsBatch();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accepted` | `long` | Yes |  |
| `events` | `List<object?>` | No |  |

### Field Usage by Operation

| Field | create |
| --- | --- |
| `accepted` | - |
| `events` | Yes |

### Operations

#### `Create(reqdata, ctrl = null) -> object?`

Create a new entity with the given data. Returns the created entity and raises on error.

```csharp
var result = client.MetricsBatch().Create(new Dictionary<string, object?>
{
    ["events"] = new List<object?>(),  // List<object?>
});
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `MetricsBatch` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

```csharp
var modelPrice = client.ModelPrice();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `as_of` | `string` | Yes |  |
| `cache_write_basis` | `string` | No |  |
| `cache_write_usd_per_mtok` | `double` | Yes |  |
| `cached_input_usd_per_mtok` | `double` | Yes |  |
| `input_usd_per_mtok` | `double` | Yes |  |
| `model_pattern` | `string` | Yes |  |
| `output_usd_per_mtok` | `double` | Yes |  |
| `price_valid_through` | `string` | No |  |
| `provider` | `string` | Yes |  |
| `source_url` | `string` | No |  |

### Operations

#### `List(reqmatch, ctrl = null) -> object?`

List entities matching the given criteria. The match is optional — call `List(null)` to list all records. Returns a list of entities, one per record, and raises on error.

```csharp
var results = (List<object?>)client.ModelPrice().List(null)!;
foreach (var item in results)
{
    Console.WriteLine(StructUtils.Jsonify(((IEntity)item!).Data()));
}
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `ModelPrice` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

```csharp
var reliability = client.Reliability();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Reliability().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Reliability` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Report

The savings report for the workspace's trial.

```csharp
var report = client.Report();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Report().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Report` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Status

The release status of Codag's reducer and its optimizations.

```csharp
var status = client.Status();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Status().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Status` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## Timeseries

Usage and reliability as a series over time, for a window of days.

```csharp
var timeseries = client.Timeseries();
```

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.Timeseries().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `Timeseries` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

```csharp
var usageSummary = client.UsageSummary();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `avoided_tokens` | `long` | Yes |  |
| `by_action` | `Dictionary<string, object?>` | Yes |  |
| `bytes_included` | `long` | Yes |  |
| `bytes_used` | `long` | Yes |  |
| `equivalent_savings_microusd` | `Dictionary<string, object?>` | Yes |  |
| `estimated_provider_spend_microusd` | `long` | Yes |  |
| `estimated_saved_microusd` | `long` | Yes |  |
| `observed_tokens` | `long` | Yes |  |
| `period_end` | `string` | Yes |  |
| `period_start` | `string` | Yes |  |
| `plan_tier` | `string` | Yes |  |

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.UsageSummary().Load(null);
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `UsageSummary` entity instance with the same options.

#### `GetName() -> string`

Return the entity name.


---

## WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

```csharp
var workspacePolicy = client.WorkspacePolicy();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled_actions` | `List<object?>` | Yes |  |
| `mode` | `string` | Yes |  |
| `pinned_client_version` | `string` | No |  |
| `required_metrics` | `bool` | Yes |  |

### Operations

#### `Load(reqmatch, ctrl = null) -> object?`

Load a single entity matching the given criteria. Returns the entity, whose record `Data()` reads, and raises on error.

```csharp
var result = client.WorkspacePolicy().Load(null);
```

#### `Update(reqdata, ctrl = null) -> object?`

Update an existing entity. Returns the updated entity and raises on error.

```csharp
var result = client.WorkspacePolicy().Update(new Dictionary<string, object?>
{
    // Fields to update
});
```

### Common Methods

#### `Data(newdata = null) -> object?`

Get or set the entity data.

#### `Match(newmatch = null) -> object?`

Get or set the entity match criteria.

#### `Make() -> IEntity`

Create a new `WorkspacePolicy` entity instance with the same options.

#### `GetName() -> string`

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

```csharp
var client = new CodagSDK(new Dictionary<string, object?>
{
    ["feature"] = new Dictionary<string, object?>
    {
        ["debug"] = new Dictionary<string, object?> { ["active"] = true },
        ["idempotency"] = new Dictionary<string, object?> { ["active"] = true },
        ["metrics"] = new Dictionary<string, object?> { ["active"] = true },
        ["paging"] = new Dictionary<string, object?> { ["active"] = true },
        ["ratelimit"] = new Dictionary<string, object?> { ["active"] = true },
        ["retry"] = new Dictionary<string, object?> { ["active"] = true },
        ["secrets"] = new Dictionary<string, object?> { ["active"] = true },
        ["test"] = new Dictionary<string, object?> { ["active"] = true },
        ["timeout"] = new Dictionary<string, object?> { ["active"] = true },
    },
});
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

