# Codag Go SDK



The Go SDK for the Codag API — an entity-oriented client using standard Go conventions. No generics required; data flows as `map[string]any`.

It exposes the API as capitalised, semantic **Entities** — e.g. `client.ActionEnvelope(nil)` — each with the same small set of operations (`List`, `Load`, `Create`, `Update`) instead of raw URL paths and query strings. You call meaning, not endpoints, which keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
```bash
go get github.com/voxgig-sdk/codag-sdk/go@latest
```

The Go module proxy resolves the version from the `go/vX.Y.Z` GitHub
release tag — see [Tags](https://github.com/voxgig-sdk/codag-sdk/tags) for the available versions.

To vendor from a local checkout instead, clone this repo alongside your
project and add a `replace` directive pointing at the checked-out
`go/` directory:

```bash
go mod edit -replace github.com/voxgig-sdk/codag-sdk/go=../codag-sdk/go
```


### On Windows

The Makefile's `publish` recipe runs Unix shell commands: on Windows, run
it from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the Codag Agent Cost API SDK for Go to this project.
Install it with `go get github.com/voxgig-sdk/codag-sdk/go@latest`. Its test client is `sdk.Test()`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client.

### Quickstart

A complete program: create a client, then call the entity operations.
Each operation returns `(value, error)` — the value is the entity (there is no `{ok, data}`
wrapper), so check `err` and read a record through the entity's
`Data()`.

```go
package main

import (
    "fmt"
    "os"
    sdk "github.com/voxgig-sdk/codag-sdk/go"
)

func main() {
    client, err := sdk.NewCodagSDK(map[string]any{
        "apikey": os.Getenv("CODAG_APIKEY"),
    })
    if err != nil {
        panic(err)
    }

    // Create a actionEnvelope.
    created, err := client.ActionEnvelope(nil).Create(map[string]any{"id": "example_id", "kind": "example_kind", "result": "example_result", "tool": map[string]any{}}, nil)
    if err != nil {
        panic(err)
    }
    fmt.Println(created.(sdk.Entity).Data())
}
```


## Error handling

Every entity operation returns `(value, error)`. Check `err` before
using the value — there is no exception to catch:

```go
timeseries, err := client.Timeseries(nil).Load(nil, nil)
if err != nil {
    // handle err
    return
}
_ = timeseries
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

`Direct` follows the same `(value, error)` convention:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example_id"},
})
if err != nil {
    // handle err
}
_ = result
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```go
result, err := client.Direct(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

if result["ok"] == true {
    fmt.Println(result["status"]) // 200
    fmt.Println(result["data"])   // response body
}
```

### Prepare a request without sending it

```go
fetchdef, err := client.Prepare(map[string]any{
    "path":   "/api/resource/{id}",
    "method": "GET",
    "params": map[string]any{"id": "example"},
})
if err != nil {
    panic(err)
}

fmt.Println(fetchdef["url"])
fmt.Println(fetchdef["method"])
fmt.Println(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```go
client := sdk.Test()

timeseries, err := client.Timeseries(nil).Load(
    nil, nil,
)
if err != nil {
    panic(err)
}
fmt.Println(timeseries.(sdk.Entity).Data()) // the entity's mock record
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```go
mockFetch := func(url string, init map[string]any) (map[string]any, error) {
    return map[string]any{
        "status":     200,
        "statusText": "OK",
        "headers":    map[string]any{},
        "json": (func() any)(func() any {
            return map[string]any{"id": "mock01"}
        }),
    }, nil
}

client, err := sdk.NewCodagSDK(map[string]any{
    "base": "http://localhost:8080",
    "system": map[string]any{
        "fetch": (func(string, map[string]any) (map[string]any, error))(mockFetch),
    },
})
if err != nil {
    panic(err)
}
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
cd go && go test ./test/...
```


## Reference

### NewCodagSDK

```go
func NewCodagSDK(options map[string]any) (*CodagSDK, error)
```

Creates a new SDK client.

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

```go
func TestSDK(testopts map[string]any, sdkopts map[string]any) *CodagSDK
```

Creates a test-mode client with mock transport. Both arguments may be `nil`.

### CodagSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `OptionsMap` | `() map[string]any` | Deep copy of current SDK options. |
| `GetUtility` | `() *Utility` | Copy of the SDK utility object. |
| `Prepare` | `(fetchargs map[string]any) (map[string]any, error)` | Build an HTTP request definition without sending. |
| `Direct` | `(fetchargs map[string]any) (map[string]any, error)` | Build and send an HTTP request. |
| `ActionEnvelope` | `(data map[string]any) CodagEntityBase` | Create an ActionEnvelope entity instance. |
| `Breakdown` | `(data map[string]any) CodagEntityBase` | Create a Breakdown entity instance. |
| `Health` | `(data map[string]any) CodagEntityBase` | Create a Health entity instance. |
| `MetricsBatch` | `(data map[string]any) CodagEntityBase` | Create a MetricsBatch entity instance. |
| `ModelPrice` | `(data map[string]any) CodagEntityBase` | Create a ModelPrice entity instance. |
| `Reliability` | `(data map[string]any) CodagEntityBase` | Create a Reliability entity instance. |
| `Report` | `(data map[string]any) CodagEntityBase` | Create a Report entity instance. |
| `Status` | `(data map[string]any) CodagEntityBase` | Create a Status entity instance. |
| `Timeseries` | `(data map[string]any) CodagEntityBase` | Create a Timeseries entity instance. |
| `UsageSummary` | `(data map[string]any) CodagEntityBase` | Create an UsageSummary entity instance. |
| `WorkspacePolicy` | `(data map[string]any) CodagEntityBase` | Create a WorkspacePolicy entity instance. |

### Entity interface (CodagEntityBase)

All entities implement the `CodagEntityBase` interface.

| Method | Signature | Description |
| --- | --- | --- |
| `Load` | `(reqmatch, ctrl map[string]any) (any, error)` | Load a single entity by match criteria, and return it. |
| `List` | `(reqmatch, ctrl map[string]any) (any, error)` | List entities matching the criteria, one per record. |
| `Create` | `(reqdata, ctrl map[string]any) (any, error)` | Create a new entity, and return it. |
| `Update` | `(reqdata, ctrl map[string]any) (any, error)` | Update an existing entity, and return it. |
| `Data` | `(args ...any) any` | Get or set entity data. |
| `Match` | `(args ...any) any` | Get or set entity match criteria. |
| `Make` | `() Entity` | Create a new instance with the same options. |
| `GetName` | `() string` | Return the entity name. |

### Result shape

Entity operations return `(value, error)`. The `value` is the entity
itself — there is no wrapper:

| Operation | `value` |
| --- | --- |
| `Load` / `Create` / `Update` | the entity, whose `Data()` reads its record (`map[string]any`) |
| `List` | a `[]any` of entities, one per record |

Check `err` first, then use the value directly (or the typed
`...Typed` variants, which return the entity's model struct and a typed
slice):

    actionEnvelope, err := client.ActionEnvelope(nil).Create(map[string]any{/* fields */}, nil)
    if err != nil { /* handle */ }
    // actionEnvelope is the entity; actionEnvelope.(sdk.Entity).Data() reads its record

Only `Direct()` returns a response envelope — a `map[string]any` with
`"ok"`, `"status"`, `"headers"`, `"data"`, and `"text"` keys. `"text"` is the
response body as received, before parsing: empty when the response has no
body, and absent when the body is bytes rather than text or the client is in
test mode.

### Entities

#### ActionEnvelope

| Field | Description |
| --- | --- |
| `"action_id"` |  |
| `"client_version"` |  |
| `"content"` |  |
| `"decision"` |  |
| `"harness"` |  |
| `"id"` |  |
| `"intent"` |  |
| `"kind"` |  |
| `"model"` |  |
| `"provider"` |  |
| `"reason"` |  |
| `"result"` |  |
| `"retrieval_handle"` |  |
| `"selectors"` |  |
| `"session_id"` |  |
| `"task"` |  |
| `"tool"` |  |
| `"usage"` |  |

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
| `"accepted"` |  |
| `"events"` |  |

Operations: Create.

API path: `/v1/metrics/batch`

#### ModelPrice

| Field | Description |
| --- | --- |
| `"as_of"` |  |
| `"cache_write_basis"` |  |
| `"cache_write_usd_per_mtok"` |  |
| `"cached_input_usd_per_mtok"` |  |
| `"input_usd_per_mtok"` |  |
| `"model_pattern"` |  |
| `"output_usd_per_mtok"` |  |
| `"price_valid_through"` |  |
| `"provider"` |  |
| `"source_url"` |  |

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
| `"avoided_tokens"` |  |
| `"by_action"` |  |
| `"bytes_included"` |  |
| `"bytes_used"` |  |
| `"equivalent_savings_microusd"` |  |
| `"estimated_provider_spend_microusd"` |  |
| `"estimated_saved_microusd"` |  |
| `"observed_tokens"` |  |
| `"period_end"` |  |
| `"period_start"` |  |
| `"plan_tier"` |  |

Operations: Load.

API path: `/v1/usage/summary`

#### WorkspacePolicy

| Field | Description |
| --- | --- |
| `"enabled_actions"` |  |
| `"mode"` |  |
| `"pinned_client_version"` |  |
| `"required_metrics"` |  |

Operations: Load, Update.

API path: `/v1/workspace/policy`



## Entities


### ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

Create an instance: `actionEnvelope := client.ActionEnvelope(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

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
| `selectors` | `[]any` |  |
| `session_id` | `string` |  |
| `task` | `string` |  |
| `tool` | `map[string]any` |  |
| `usage` | `map[string]any` |  |

#### Example: Create

```go
result, err := client.ActionEnvelope(nil).Create(map[string]any{
    "id": "example_id",
    "kind": "example_kind",
    "result": "example_result",
    "tool": map[string]any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Create an instance: `breakdown := client.Breakdown(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
breakdown, err := client.Breakdown(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(breakdown.(sdk.Entity).Data()) // the loaded entity's record
```


### Health

Whether the API is up. Needs no key.

Create an instance: `health := client.Health(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
health, err := client.Health(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(health.(sdk.Entity).Data()) // the loaded entity's record
```


### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Create an instance: `metricsBatch := client.MetricsBatch(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Create(data, ctrl)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `accepted` | `int` |  |
| `events` | `[]any` |  |

#### Example: Create

```go
result, err := client.MetricsBatch(nil).Create(map[string]any{
    "events": []any{},
}, nil)
if err != nil {
    panic(err)
}
fmt.Println(result.(sdk.Entity).Data()) // the created entity's record
```


### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

Create an instance: `modelPrice := client.ModelPrice(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `List(match, ctrl)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `as_of` | `string` |  |
| `cache_write_basis` | `string` |  |
| `cache_write_usd_per_mtok` | `float64` |  |
| `cached_input_usd_per_mtok` | `float64` |  |
| `input_usd_per_mtok` | `float64` |  |
| `model_pattern` | `string` |  |
| `output_usd_per_mtok` | `float64` |  |
| `price_valid_through` | `string` |  |
| `provider` | `string` |  |
| `source_url` | `string` |  |

#### Example: List

```go
modelPriceList, err := client.ModelPrice(nil).List(nil, nil)
if err != nil {
    panic(err)
}
// A []any of entities, one per record.
for _, item := range modelPriceList.([]any) {
    fmt.Println(item.(sdk.Entity).Data())
}
```


### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

Create an instance: `reliability := client.Reliability(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
reliability, err := client.Reliability(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(reliability.(sdk.Entity).Data()) // the loaded entity's record
```


### Report

The savings report for the workspace's trial.

Create an instance: `report := client.Report(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
report, err := client.Report(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(report.(sdk.Entity).Data()) // the loaded entity's record
```


### Status

The release status of Codag's reducer and its optimizations.

Create an instance: `status := client.Status(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
status, err := client.Status(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(status.(sdk.Entity).Data()) // the loaded entity's record
```


### Timeseries

Usage and reliability as a series over time, for a window of days.

Create an instance: `timeseries := client.Timeseries(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Example: Load

```go
timeseries, err := client.Timeseries(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(timeseries.(sdk.Entity).Data()) // the loaded entity's record
```


### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Create an instance: `usageSummary := client.UsageSummary(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avoided_tokens` | `int` |  |
| `by_action` | `map[string]any` |  |
| `bytes_included` | `int` |  |
| `bytes_used` | `int` |  |
| `equivalent_savings_microusd` | `map[string]any` |  |
| `estimated_provider_spend_microusd` | `int` |  |
| `estimated_saved_microusd` | `int` |  |
| `observed_tokens` | `int` |  |
| `period_end` | `string` |  |
| `period_start` | `string` |  |
| `plan_tier` | `string` |  |

#### Example: Load

```go
usageSummary, err := client.UsageSummary(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(usageSummary.(sdk.Entity).Data()) // the loaded entity's record
```


### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Create an instance: `workspacePolicy := client.WorkspacePolicy(nil)`

#### Operations

| Method | Description |
| --- | --- |
| `Load(match, ctrl)` | Load a single entity by match criteria. |
| `Update(data, ctrl)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `enabled_actions` | `[]any` |  |
| `mode` | `string` |  |
| `pinned_client_version` | `string` |  |
| `required_metrics` | `bool` |  |

#### Example: Load

```go
workspacePolicy, err := client.WorkspacePolicy(nil).Load(nil, nil)
if err != nil {
    panic(err)
}
fmt.Println(workspacePolicy.(sdk.Entity).Data()) // the loaded entity's record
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

Features are the extension mechanism. A feature implements the
`Feature` interface and provides hooks — functions keyed by pipeline
stage names.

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

### Data as maps

The Go SDK uses `map[string]any` throughout rather than typed structs.
This mirrors the dynamic nature of the API and keeps the SDK
flexible: code that works with the maps needs no regeneration when the
API schema changes. The typed models in `entity/types.go` follow the
schema only when the SDK is regenerated.

An operation returns the entity, and its `Data()` returns the record. Use
`core.ToMapAny()` to safely cast that record, or data nested in it, to
`map[string]any`: it returns `nil` for anything else, an entity included.

### Package structure

```
github.com/voxgig-sdk/codag-sdk/go/
├── codag.go        # Root package — type aliases and constructors
├── core/               # SDK core — client, types, pipeline
├── entity/             # Entity implementations
├── feature/            # Feature implementations
├── utility/            # Utility functions and struct library
└── test/               # Test suites
```

The root package (`github.com/voxgig-sdk/codag-sdk/go`) re-exports everything needed
for normal use. Import sub-packages only when you need specific types
like `core.ToMapAny`.

### Entity state

Entity instances are stateful. After a successful `Load`, the entity
stores the returned data and match criteria internally.

```go
timeseries := client.Timeseries(nil)
timeseries.Load(nil, nil)

// timeseries.Data() now returns the timeseries data from the last load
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
