# Codag C# SDK



The C# SDK for the Codag API — an entity-oriented client following idiomatic C# conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `client.ActionEnvelope()` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to NuGet. Install it from the GitHub
release tag (`csharp/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/codag-sdk/tags)) or
from a source checkout — build the library and add a project reference:

```bash
cd csharp && dotnet build CodagSDK.csproj
```


### On Windows

The Makefile's `publish` recipe runs Unix shell commands: on Windows, run
it from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the Codag Agent Cost API SDK for C# to this project.
Install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. Its test client is `CodagSDK.TestSDK(null, null)`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client.

### 1. Create a client

```csharp
using CodagSdk;
using Voxgig.Struct;

var client = new CodagSDK(new Dictionary<string, object?>
{
    ["apikey"] = Environment.GetEnvironmentVariable("CODAG_APIKEY"),
});
```

### 2. Create

```csharp
// Create — returns the created entity (as object?)
var created = client.ActionEnvelope().Create(new Dictionary<string, object?> { ["id"] = "example_id", ["kind"] = "example_kind", ["result"] = "example_result", ["tool"] = new Dictionary<string, object?>() });

```


## Error handling

Entity operations throw on failure, so wrap them in `try` / `catch`:

```csharp
try
{
    var timeseries = (IEntity)client.Timeseries().Load(null)!;
    Console.WriteLine(StructUtils.Jsonify(timeseries.Data()));
}
catch (Exception err)
{
    Console.WriteLine($"load failed: {err.Message}");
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

`Direct()` does **not** throw — it
returns the result dictionary. Branch on `ok`; on failure `status` holds the HTTP
status (for error responses) and `err` holds a transport error:

```csharp
var result = client.Direct(new Dictionary<string, object?>
{
    ["path"] = "/api/resource/{id}",
    ["method"] = "GET",
    ["params"] = new Dictionary<string, object?> { ["id"] = "example_id" },
});

if (!Equals(result["ok"], true))
{
    result.TryGetValue("status", out var status);
    result.TryGetValue("err", out var err);
    Console.WriteLine($"request failed: {status} {err}");
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```csharp
var result = client.Direct(new Dictionary<string, object?>
{
    ["path"] = "/api/resource/{id}",
    ["method"] = "GET",
    ["params"] = new Dictionary<string, object?> { ["id"] = "example" },
});

if (Equals(result["ok"], true))
{
    Console.WriteLine(result["status"]);  // 200
    Console.WriteLine(result["data"]);    // response body
}
else
{
    // A non-2xx response carries status + data (the error body); a
    // transport-level failure carries err instead. Only one is present, so
    // read both with TryGetValue rather than indexing a key that may be absent.
    result.TryGetValue("status", out var status);
    result.TryGetValue("err", out var err);
    Console.WriteLine($"{status} {err}");
}
```

### Prepare a request without sending it

```csharp
// Prepare() returns the fetch definition and raises on error.
var fetchdef = client.Prepare(new Dictionary<string, object?>
{
    ["path"] = "/api/resource/{id}",
    ["method"] = "GET",
    ["params"] = new Dictionary<string, object?> { ["id"] = "example" },
});

Console.WriteLine(fetchdef["url"]);
Console.WriteLine(fetchdef["method"]);
Console.WriteLine(fetchdef["headers"]);
```

### Use test mode

Create a mock client for unit testing — no server required:

```csharp
var client = CodagSDK.TestSDK(null, null);

// Entity ops return the entity; they raise on error.
var timeseries = (IEntity)client.Timeseries().Load(null)!;
// Data() reads the entity's mock record
Console.WriteLine(StructUtils.Jsonify(timeseries.Data()));
```

### Use a custom fetch function

Replace the HTTP transport with your own delegate:

```csharp
Func<string, Dictionary<string, object?>, Dictionary<string, object?>> mockFetch =
    (url, init) => new Dictionary<string, object?>
    {
        ["status"] = 200,
        ["statusText"] = "OK",
        ["headers"] = new Dictionary<string, object?>(),
        ["json"] = (Func<object?>)(() => new Dictionary<string, object?> { ["id"] = "mock01" }),
    };

var client = new CodagSDK(new Dictionary<string, object?>
{
    ["base"] = "http://localhost:8080",
    ["system"] = new Dictionary<string, object?>
    {
        ["fetch"] = mockFetch,
    },
});
```

### Run live tests

Create a `.env.local` file at the project root:

```
CODAG_TEST_LIVE=TRUE
CODAG_APIKEY=<your-key>
```

Each entity's tests also read `CODAG_TEST_<ENTITY>_ENTID`, with the
entity's name in capitals: a JSON object of the ids of existing records, for
the tests that do not create their own.

Then run:

```bash
cd csharp && dotnet test
```


## Reference

### CodagSDK

```csharp
using CodagSdk;

var client = new CodagSDK(options);
```

Creates a new SDK client. `options` is a `Dictionary<string, object?>`.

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

### TestSDK

```csharp
var client = CodagSDK.TestSDK(testopts, sdkopts);
```

Creates a test-mode client with mock transport. Both arguments may be `null`.

### CodagSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `OptionsMap` | `() -> Dictionary` | Deep copy of current SDK options. |
| `GetUtility` | `() -> Utility` | Copy of the SDK utility object. |
| `Prepare` | `(fetchargs) -> Dictionary` | Build an HTTP request definition without sending. Raises on error. |
| `Direct` | `(fetchargs) -> Dictionary` | Build and send an HTTP request. Returns a result dictionary (branch on `ok`). |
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
| `Load` | `(reqmatch, ctrl) -> object?` | Load a single entity by match criteria, and return it. Raises on error. |
| `List` | `(reqmatch, ctrl) -> object?` | List entities matching the criteria, one per record. Raises on error. |
| `Create` | `(reqdata, ctrl) -> object?` | Create a new entity, and return it. Raises on error. |
| `Update` | `(reqdata, ctrl) -> object?` | Update an existing entity, and return it. Raises on error. |
| `Data` | `(newdata) -> object?` | Get or set entity data. |
| `Match` | `(newmatch) -> object?` | Get or set entity match criteria. |
| `Make` | `() -> IEntity` | Create a new instance with the same options. |
| `GetName` | `() -> string` | Return the entity name. |

### Result shape

Entity operations return the entity, and `List` a list of entities, one per
record, as `object?`; an entity is an `IEntity`, whose `Data()` reads its
record. They raise on error, so wrap calls in `try`/`catch` to handle
failures.

The `Direct()` escape hatch never raises — it returns a result
`Dictionary<string, object?>` you branch on via `result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `true` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `Dictionary` | Response headers. |
| `data` | `object?` | Parsed JSON response body. |
| `text` | `string` | Response body as received, before parsing. |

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

Operations: Create.

API path: `/v1/actions/reduce`

#### Breakdown


Operations: Load.

API path: `/v1/usage/breakdown`

#### Health


Operations: Load.

API path: `/health`

#### MetricsBatch

| Field | Description |
| --- | --- |
| `accepted` |  |
| `events` |  |

Operations: Create.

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

Operations: List.

API path: `/v1/model-prices`

#### Reliability


Operations: Load.

API path: `/v1/usage/reliability`

#### Report


Operations: Load.

API path: `/v1/trials/report`

#### Status


Operations: Load.

API path: `/v1/service/status`

#### Timeseries


Operations: Load.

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

Operations: Load.

API path: `/v1/usage/summary`

#### WorkspacePolicy

| Field | Description |
| --- | --- |
| `enabled_actions` |  |
| `mode` |  |
| `pinned_client_version` |  |
| `required_metrics` |  |

Operations: Load, Update.

API path: `/v1/workspace/policy`



## Entities


### ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

Create an instance: `var actionEnvelope = client.ActionEnvelope();`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `action_id` | `string` |  |
| `client_version` | `string` |  |
| `content` | `string` |  |
| `decision` | `string` |  |
| `harness` | `string` |  |
| `id` | `string` |  |
| `intent` | `string` |  |
| `kind` | `string` |  |
| `model` | `string` |  |
| `provider` | `string` |  |
| `reason` | `string` |  |
| `result` | `string` |  |
| `retrieval_handle` | `string` |  |
| `selectors` | `List<object?>` |  |
| `session_id` | `string` |  |
| `task` | `string` |  |
| `tool` | `Dictionary<string, object?>` |  |
| `usage` | `Dictionary<string, object?>` |  |

#### Example: Create

```csharp
var actionEnvelope = client.ActionEnvelope().Create(new Dictionary<string, object?>
{
    ["id"] = "example_id",  // string
    ["kind"] = "example_kind",  // string
    ["result"] = "example_result",  // string
    ["tool"] = new Dictionary<string, object?>(),  // Dictionary<string, object?>
});
```


### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Create an instance: `var breakdown = client.Breakdown();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var breakdown = client.Breakdown().Load(null);
```


### Health

Whether the API is up. Needs no key.

Create an instance: `var health = client.Health();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var health = client.Health().Load(null);
```


### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Create an instance: `var metricsBatch = client.MetricsBatch();`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `accepted` | `long` |  |
| `events` | `List<object?>` |  |

#### Example: Create

```csharp
var metricsBatch = client.MetricsBatch().Create(new Dictionary<string, object?>
{
    ["events"] = new List<object?>(),  // List<object?>
});
```


### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

Create an instance: `var modelPrice = client.ModelPrice();`

#### Operations

| Method | Description |
| --- | --- |
| `List(null)` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `as_of` | `string` |  |
| `cache_write_basis` | `string` |  |
| `cache_write_usd_per_mtok` | `double` |  |
| `cached_input_usd_per_mtok` | `double` |  |
| `input_usd_per_mtok` | `double` |  |
| `model_pattern` | `string` |  |
| `output_usd_per_mtok` | `double` |  |
| `price_valid_through` | `string` |  |
| `provider` | `string` |  |
| `source_url` | `string` |  |

#### Example: List

```csharp
var modelPriceList = client.ModelPrice().List(null);
```


### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

Create an instance: `var reliability = client.Reliability();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var reliability = client.Reliability().Load(null);
```


### Report

The savings report for the workspace's trial.

Create an instance: `var report = client.Report();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var report = client.Report().Load(null);
```


### Status

The release status of Codag's reducer and its optimizations.

Create an instance: `var status = client.Status();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var status = client.Status().Load(null);
```


### Timeseries

Usage and reliability as a series over time, for a window of days.

Create an instance: `var timeseries = client.Timeseries();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Example: Load

```csharp
var timeseries = client.Timeseries().Load(null);
```


### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Create an instance: `var usageSummary = client.UsageSummary();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avoided_tokens` | `long` |  |
| `by_action` | `Dictionary<string, object?>` |  |
| `bytes_included` | `long` |  |
| `bytes_used` | `long` |  |
| `equivalent_savings_microusd` | `Dictionary<string, object?>` |  |
| `estimated_provider_spend_microusd` | `long` |  |
| `estimated_saved_microusd` | `long` |  |
| `observed_tokens` | `long` |  |
| `period_end` | `string` |  |
| `period_start` | `string` |  |
| `plan_tier` | `string` |  |

#### Example: Load

```csharp
var usageSummary = client.UsageSummary().Load(null);
```


### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Create an instance: `var workspacePolicy = client.WorkspacePolicy();`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match)` | Load a single entity by match criteria. |
| `Update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `enabled_actions` | `List<object?>` |  |
| `mode` | `string` |  |
| `pinned_client_version` | `string` |  |
| `required_metrics` | `bool` |  |

#### Example: Load

```csharp
var workspacePolicy = client.WorkspacePolicy().Load(null);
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

Features are the extension mechanism. A feature is a C# class extending `BaseFeature`
with hook methods named after pipeline stages (e.g. `PrePoint`,
`PreSpec`). Each method receives the context.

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

### Data as dictionaries

The C# SDK uses a loose object model — `Dictionary<string, object?>`
throughout — rather than a bespoke typed class per endpoint. This mirrors
the dynamic nature of the API and keeps the SDK flexible: no regeneration is
needed when the API schema changes.

Use `Helpers.ToMapAny(value)` to safely coerce a value to a
`Dictionary<string, object?>`. A `CodagTypes.cs` module of
reference `record` types is also generated for editor documentation.

### Project structure

```
csharp/
├── CodagSDK.csproj    -- Library project (compiles everything except test/)
├── core/                       -- Main SDK client, config, entity base, error type
├── entity/                     -- Entity implementations
├── feature/                    -- Feature implementations
├── utility/                    -- Utility functions and the vendored struct library
└── test/                       -- xUnit test suites
```

The main client class (`CodagSDK`, namespace
`CodagSdk`) exposes the entity accessors. Reference entity or
utility types directly only when needed.

### Entity state

Entity instances are stateful. After a successful `load`, the entity
stores the returned data and match criteria internally.

```csharp
var timeseries = client.Timeseries();
timeseries.Load(null);

// timeseries.Data() now returns the timeseries data from the last Load
// timeseries.Match() returns the last match criteria
```

Call `Make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for the operations each
entity declares.

`Direct()` gives full control over the HTTP request. Use it for
non-standard endpoints, bulk operations, or any path not modelled as
an entity. `Prepare()` builds the request without sending it — useful
for debugging or custom transport.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
