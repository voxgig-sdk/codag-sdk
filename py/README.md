# Codag Python SDK



The Python SDK for the Codag API — an entity-oriented client following Pythonic conventions.

The SDK exposes the API as capitalised, semantic **Entities** — for example `client.ActionEnvelope()` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
The package needs Python 3.10 or later.

This package is not yet published to PyPI. Install it from the GitHub
release tag (`py/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/codag-sdk/tags)) or
from a source checkout:

```bash
pip install -e .
```


### On Windows

The Makefile's `clean` and `publish` recipes run Unix shell commands: on Windows, run
them from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the Codag Agent Cost API SDK for Python to this project.
Install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. Its test client is `CodagSDK.test()`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client.

### 1. Create a client

```python
import os
from codag_sdk import CodagSDK

client = CodagSDK({
    "apikey": os.environ.get("CODAG_APIKEY"),
})
```

### 2. Create

```python
# Create — returns the ENTITY (call data_get() for the record)
created = client.ActionEnvelope().create({"id": "example_id", "kind": "example_kind", "result": "example_result", "tool": {}})

```


## Error handling

Entity operations raise on failure, so wrap them in `try` / `except`:

```python
try:
    timeseries = client.Timeseries().load()
    print(timeseries.data_get())
except Exception as err:
    print(f"load failed: {err}")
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

`direct()` does **not** raise — it returns the result envelope. Branch
on `ok`; on failure `status` holds the HTTP status (for error responses)
and `err` holds a transport error, so read both defensively:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example_id"},
})

if not result["ok"]:
    print("request failed:", result.get("status"), result.get("err"))
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```python
result = client.direct({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example"},
})

if result["ok"]:
    print(result["status"])  # 200
    print(result["data"])    # response body
else:
    # A non-2xx response carries status + data (the error body); a
    # transport-level failure carries err instead. Only one is present, so
    # read both with .get() rather than indexing a key that may be absent.
    print(result.get("status"), result.get("err"))
```

### Prepare a request without sending it

```python
# prepare() returns the fetch definition and raises on error.
fetchdef = client.prepare({
    "path": "/api/resource/{id}",
    "method": "GET",
    "params": {"id": "example"},
})

print(fetchdef["url"])
print(fetchdef["method"])
print(fetchdef["headers"])
```

### Use test mode

Create a mock client for unit testing — no server required:

```python
client = CodagSDK.test()

# Entity ops return the entity; they raise on error.
timeseries = client.Timeseries().load()
# data_get() on an entity reads its mock response record
```

### Use a custom fetch function

Replace the HTTP transport with your own function:

```python
def mock_fetch(url, init):
    return {
        "status": 200,
        "statusText": "OK",
        "headers": {},
        "json": lambda: {"id": "mock01"},
    }, None

client = CodagSDK({
    "base": "http://localhost:8080",
    "system": {
        "fetch": mock_fetch,
    },
})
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
cd py && pytest test/
```


## Reference

### CodagSDK

```python
from codag_sdk import CodagSDK

client = CodagSDK(options)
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

### test

```python
client = CodagSDK.test(testopts, sdkopts)
```

Creates a test-mode client with mock transport. Both arguments may be `None`.

### CodagSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `options_map` | `() -> dict` | Deep copy of current SDK options. |
| `get_utility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) -> dict` | Build an HTTP request definition without sending. Raises on error. |
| `direct` | `(fetchargs) -> dict` | Build and send an HTTP request. Returns a result dict (branch on `ok`). |
| `ActionEnvelope` | `(data) -> ActionEnvelopeEntity` | Create an ActionEnvelope entity instance. |
| `Breakdown` | `(data) -> BreakdownEntity` | Create a Breakdown entity instance. |
| `Health` | `(data) -> HealthEntity` | Create a Health entity instance. |
| `MetricsBatch` | `(data) -> MetricsBatchEntity` | Create a MetricsBatch entity instance. |
| `ModelPrice` | `(data) -> ModelPriceEntity` | Create a ModelPrice entity instance. |
| `Reliability` | `(data) -> ReliabilityEntity` | Create a Reliability entity instance. |
| `Report` | `(data) -> ReportEntity` | Create a Report entity instance. |
| `Status` | `(data) -> StatusEntity` | Create a Status entity instance. |
| `Timeseries` | `(data) -> TimeseriesEntity` | Create a Timeseries entity instance. |
| `UsageSummary` | `(data) -> UsageSummaryEntity` | Create an UsageSummary entity instance. |
| `WorkspacePolicy` | `(data) -> WorkspacePolicyEntity` | Create a WorkspacePolicy entity instance. |

### Entity interface

Each entity has only the operations its model declares; see its section below.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) -> any` | Load a single entity by match criteria, and return it. Raises on error. |
| `list` | `(reqmatch, ctrl) -> list` | List entities matching the criteria, one per record. Raises on error. |
| `create` | `(reqdata, ctrl) -> any` | Create a new entity, and return it. Raises on error. |
| `update` | `(reqdata, ctrl) -> any` | Update an existing entity, and return it. Raises on error. |
| `data_get` | `() -> dict` | Get entity data. |
| `data_set` | `(data)` | Set entity data. |
| `match_get` | `() -> dict` | Get entity match criteria. |
| `match_set` | `(match)` | Set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `get_name` | `() -> str` | Return the entity name. |

### Result shape

Entity operations return the entity, and `list` a `list` of entities, one
per record; an entity's `data_get()` reads its record (a `dict`). They raise
on error, so wrap calls in `try`/`except` to handle failures.

The `direct()` escape hatch never raises — it returns a result `dict`
you branch on via `result["ok"]`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `bool` | `True` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `dict` | Response headers. |
| `data` | `any` | Parsed JSON response body. |
| `text` | `str` | Response body as received, before parsing. |

`text` is empty when the response has no body, and absent when the body is
bytes rather than text or the client is in test mode.
On error, `ok` is `False` and `err` contains the error value.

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

Create an instance: `action_envelope = client.ActionEnvelope()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `action_id` | `str` |  |
| `client_version` | `str` |  |
| `content` | `str` |  |
| `decision` | `str` |  |
| `harness` | `str` |  |
| `id` | `str` |  |
| `intent` | `str` |  |
| `kind` | `str` |  |
| `model` | `str` |  |
| `provider` | `str` |  |
| `reason` | `str` |  |
| `result` | `str` |  |
| `retrieval_handle` | `str` |  |
| `selectors` | `list` |  |
| `session_id` | `str` |  |
| `task` | `str` |  |
| `tool` | `dict` |  |
| `usage` | `dict` |  |

#### Example: Create

```python
action_envelope = client.ActionEnvelope().create({
    "id": "example_id",  # str
    "kind": "example_kind",  # str
    "result": "example_result",  # str
    "tool": {},  # dict
})
```


### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Create an instance: `breakdown = client.Breakdown()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
breakdown = client.Breakdown().load()
```


### Health

Whether the API is up. Needs no key.

Create an instance: `health = client.Health()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
health = client.Health().load()
```


### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Create an instance: `metrics_batch = client.MetricsBatch()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `accepted` | `int` |  |
| `events` | `list` |  |

#### Example: Create

```python
metrics_batch = client.MetricsBatch().create({
    "events": [],  # list
})
```


### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

Create an instance: `model_price = client.ModelPrice()`

#### Operations

| Method | Description |
| --- | --- |
| `list()` | List entities, optionally matching the given criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `as_of` | `str` |  |
| `cache_write_basis` | `str` |  |
| `cache_write_usd_per_mtok` | `float` |  |
| `cached_input_usd_per_mtok` | `float` |  |
| `input_usd_per_mtok` | `float` |  |
| `model_pattern` | `str` |  |
| `output_usd_per_mtok` | `float` |  |
| `price_valid_through` | `str` |  |
| `provider` | `str` |  |
| `source_url` | `str` |  |

#### Example: List

```python
model_price_list = client.ModelPrice().list()
```


### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

Create an instance: `reliability = client.Reliability()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
reliability = client.Reliability().load()
```


### Report

The savings report for the workspace's trial.

Create an instance: `report = client.Report()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
report = client.Report().load()
```


### Status

The release status of Codag's reducer and its optimizations.

Create an instance: `status = client.Status()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
status = client.Status().load()
```


### Timeseries

Usage and reliability as a series over time, for a window of days.

Create an instance: `timeseries = client.Timeseries()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```python
timeseries = client.Timeseries().load()
```


### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Create an instance: `usage_summary = client.UsageSummary()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avoided_tokens` | `int` |  |
| `by_action` | `dict` |  |
| `bytes_included` | `int` |  |
| `bytes_used` | `int` |  |
| `equivalent_savings_microusd` | `dict` |  |
| `estimated_provider_spend_microusd` | `int` |  |
| `estimated_saved_microusd` | `int` |  |
| `observed_tokens` | `int` |  |
| `period_end` | `str` |  |
| `period_start` | `str` |  |
| `plan_tier` | `str` |  |

#### Example: Load

```python
usage_summary = client.UsageSummary().load()
```


### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Create an instance: `workspace_policy = client.WorkspacePolicy()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |
| `update(data)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `enabled_actions` | `list` |  |
| `mode` | `str` |  |
| `pinned_client_version` | `str` |  |
| `required_metrics` | `bool` |  |

#### Example: Load

```python
workspace_policy = client.WorkspacePolicy().load()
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

Features are the extension mechanism. A feature is a Python class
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

### Data as dicts

The Python SDK uses plain dicts throughout rather than typed
objects. This mirrors the dynamic nature of the API and keeps the
SDK flexible: code that works with the dicts needs no regeneration
when the API schema changes. The typed models in
`codag_sdk/codag_types.py` follow the schema only when the
SDK is regenerated.

Use `helpers.to_map()` to safely validate that a value is a dict.

### Module structure

```
py/
├── codag_sdk/          -- Main SDK package
│   ├── __init__.py     -- The SDK class
│   ├── config.py       -- Configuration
│   ├── schema.py       -- Generated option + entity specs
│   ├── features.py     -- Feature factory
│   ├── codag_types.py  -- Typed models (TypedDict)
│   ├── core/           -- Core types and context
│   ├── entity/         -- Entity implementations
│   ├── feature/        -- Feature implementations
│   └── utility/        -- Utility functions and struct library
└── test/               -- Test suites
```

The main module is the package `codag_sdk`: its `__init__.py` exports the
SDK class. Import entity or utility modules directly only when needed.

### Entity state

Entity instances are stateful. After a successful `load`, the entity
stores the returned data and match criteria internally.

```python
timeseries = client.Timeseries()
timeseries.load()

# timeseries.data_get() now returns the timeseries data from the last load
# timeseries.match_get() returns the last match criteria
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
