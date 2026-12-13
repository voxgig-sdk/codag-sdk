# Codag Java SDK



The Java SDK for the Codag API — an entity-oriented client following idiomatic Java conventions.

The SDK exposes the API as semantic **Entities** — for example `client.actionEnvelope(null)` — each
carrying a small, uniform set of operations (`list`, `load`, `create`, `update`) instead of raw URL
paths and query strings. You work with named resources and verbs, which
keeps the cognitive load low.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to Maven Central. Install it from the GitHub
release tag (`java/vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/codag-sdk/tags)) or
from a source checkout — build the library with Maven:

```bash
cd java && mvn install
```


### On Windows

The Makefile's `publish` recipe runs Unix shell commands: on Windows, run
it from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the Codag Agent Cost API SDK for Java to this project.
Install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. Its test client is `CodagSDK.testSDK(null, null)`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client.

### 1. Create a client

```java
import java.util.List;
import java.util.Map;
import voxgig.codagsdk.core.CodagSDK;
import voxgig.codagsdk.core.SdkEntity;

Map<String, Object> options = new java.util.LinkedHashMap<>();
options.put("apikey", System.getenv("CODAG_APIKEY"));
CodagSDK client = new CodagSDK(options);
```

### 2. Create

```java
// Create — returns the ENTITY (call data() for the record)
Object created = client.actionEnvelope(null).create(Map.of("id", "example_id", "kind", "example_kind", "result", "example_result", "tool", Map.of()), null);

```


## Error handling

Entity operations throw a `RuntimeException` on failure, so wrap them in
`try` / `catch`:

```java
try {
    SdkEntity timeseries = (SdkEntity) client.timeseries(null).load(null, null);
    System.out.println(timeseries.data());
}
catch (RuntimeException err) {
    System.out.println("load failed: " + err.getMessage());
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

```java
Map<String, Object> result = client.direct(Map.of(
    "path", "/api/resource/{id}",
    "method", "GET",
    "params", Map.of("id", "example_id")));

if (!Boolean.TRUE.equals(result.get("ok"))) {
    System.out.println("request failed: " + result.get("status") + " " + result.get("err"));
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```java
Map<String, Object> result = client.direct(Map.of(
    "path", "/api/resource/{id}",
    "method", "GET",
    "params", Map.of("id", "example")));

if (Boolean.TRUE.equals(result.get("ok"))) {
    System.out.println(result.get("status"));  // 200
    System.out.println(result.get("data"));    // response body
}
else {
    // A non-2xx response carries status + data (the error body); a
    // transport-level failure carries err instead. Only one is present, so
    // read both — an absent key simply reads as null.
    System.out.println(result.get("status") + " " + result.get("err"));
}
```

### Prepare a request without sending it

```java
// prepare() returns the fetch definition and raises on error.
Map<String, Object> fetchdef = client.prepare(Map.of(
    "path", "/api/resource/{id}",
    "method", "GET",
    "params", Map.of("id", "example")));

System.out.println(fetchdef.get("url"));
System.out.println(fetchdef.get("method"));
System.out.println(fetchdef.get("headers"));
```

### Use test mode

Create a mock client for unit testing — no server required:

```java
CodagSDK client = CodagSDK.testSDK(null, null);

// Entity ops return the entity; they raise on error.
SdkEntity timeseries = (SdkEntity) client.timeseries(null).load(null, null);
// data() reads the entity's mock record
System.out.println(timeseries.data());
```

### Use a custom fetch function

Replace the HTTP transport with your own `BiFunction`:

```java
java.util.function.BiFunction<String, Map<String, Object>, Object> mockFetch =
    (url, init) -> {
        Map<String, Object> res = new java.util.LinkedHashMap<>();
        res.put("status", 200);
        res.put("statusText", "OK");
        res.put("headers", new java.util.LinkedHashMap<String, Object>());
        res.put("json", (java.util.function.Supplier<Object>) () ->
            Map.of("id", "mock01"));
        return res;
    };

Map<String, Object> options = new java.util.LinkedHashMap<>();
options.put("base", "http://localhost:8080");
options.put("system", Map.of("fetch", mockFetch));
CodagSDK client = new CodagSDK(options);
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
cd java && mvn test
```


## Reference

### CodagSDK

```java
CodagSDK client = new CodagSDK(options);
```

Creates a new SDK client. `options` is a `Map<String, Object>`.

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

```java
CodagSDK client = CodagSDK.testSDK(testopts, sdkopts);
```

Creates a test-mode client with mock transport. Both arguments may be `null`.

### CodagSDK methods

| Method | Signature | Description |
| --- | --- | --- |
| `optionsMap` | `() -> Map` | Deep copy of current SDK options. |
| `getUtility` | `() -> Utility` | Copy of the SDK utility object. |
| `prepare` | `(fetchargs) -> Map` | Build an HTTP request definition without sending. Raises on error. |
| `direct` | `(fetchargs) -> Map` | Build and send an HTTP request. Returns a result map (branch on `ok`). |
| `actionEnvelope` | `(entopts) -> SdkEntity` | Create an ActionEnvelope entity instance. |
| `breakdown` | `(entopts) -> SdkEntity` | Create a Breakdown entity instance. |
| `health` | `(entopts) -> SdkEntity` | Create a Health entity instance. |
| `metricsBatch` | `(entopts) -> SdkEntity` | Create a MetricsBatch entity instance. |
| `modelPrice` | `(entopts) -> SdkEntity` | Create a ModelPrice entity instance. |
| `reliability` | `(entopts) -> SdkEntity` | Create a Reliability entity instance. |
| `report` | `(entopts) -> SdkEntity` | Create a Report entity instance. |
| `status` | `(entopts) -> SdkEntity` | Create a Status entity instance. |
| `timeseries` | `(entopts) -> SdkEntity` | Create a Timeseries entity instance. |
| `usageSummary` | `(entopts) -> SdkEntity` | Create an UsageSummary entity instance. |
| `workspacePolicy` | `(entopts) -> SdkEntity` | Create a WorkspacePolicy entity instance. |

### Entity interface

Each entity has only the operations its model declares; see its section below.

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `(reqmatch, ctrl) -> Object` | Load a single entity by match criteria, and return it. Raises on error. |
| `list` | `(reqmatch, ctrl) -> Object` | List entities matching the criteria, one per record. Raises on error. |
| `create` | `(reqdata, ctrl) -> Object` | Create a new entity, and return it. Raises on error. |
| `update` | `(reqdata, ctrl) -> Object` | Update an existing entity, and return it. Raises on error. |
| `data` | `(newdata...) -> Object` | Get or set entity data. |
| `match` | `(newmatch...) -> Object` | Get or set entity match criteria. |
| `make` | `() -> Entity` | Create a new instance with the same options. |
| `getName` | `() -> String` | Return the entity name. |

### Result shape

Entity operations return the entity, and `list` a list of entities, one per
record, as `Object`; an entity is an `SdkEntity`, whose `data()` reads its
record. They raise on error, so wrap calls in `try`/`catch` to handle
failures.

The `direct()` escape hatch never raises — it returns a result
`Map<String, Object>` you branch on via `result.get("ok")`:

| Key | Type | Description |
| --- | --- | --- |
| `ok` | `Boolean` | `true` if the HTTP status is 2xx. |
| `status` | `int` | HTTP status code. |
| `headers` | `Map` | Response headers. |
| `data` | `Object` | Parsed JSON response body. |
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

Create an instance: `SdkEntity actionEnvelope = client.actionEnvelope(null);`

#### Operations

| Method | Description |
| --- | --- |
| `create(data, null)` | Create a new entity with the given data. |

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
| `selectors` | `List<Object>` |  |
| `session_id` | `String` |  |
| `task` | `String` |  |
| `tool` | `Map<String, Object>` |  |
| `usage` | `Map<String, Object>` |  |

#### Example: Create

```java
Object actionEnvelope = client.actionEnvelope(null).create(Map.of(
    "id", "example_id",  // String
    "kind", "example_kind",  // String
    "result", "example_result",  // String
    "tool", Map.of()  // Map<String, Object>
), null);
```


### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Create an instance: `SdkEntity breakdown = client.breakdown(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object breakdown = client.breakdown(null).load(null, null);
```


### Health

Whether the API is up. Needs no key.

Create an instance: `SdkEntity health = client.health(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object health = client.health(null).load(null, null);
```


### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Create an instance: `SdkEntity metricsBatch = client.metricsBatch(null);`

#### Operations

| Method | Description |
| --- | --- |
| `create(data, null)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `accepted` | `Long` |  |
| `events` | `List<Object>` |  |

#### Example: Create

```java
Object metricsBatch = client.metricsBatch(null).create(Map.of(
    "events", List.of()  // List<Object>
), null);
```


### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

Create an instance: `SdkEntity modelPrice = client.modelPrice(null);`

#### Operations

| Method | Description |
| --- | --- |
| `list(null, null)` | List entities, optionally matching the given criteria. |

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

```java
Object modelPriceList = client.modelPrice(null).list(null, null);
```


### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

Create an instance: `SdkEntity reliability = client.reliability(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object reliability = client.reliability(null).load(null, null);
```


### Report

The savings report for the workspace's trial.

Create an instance: `SdkEntity report = client.report(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object report = client.report(null).load(null, null);
```


### Status

The release status of Codag's reducer and its optimizations.

Create an instance: `SdkEntity status = client.status(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object status = client.status(null).load(null, null);
```


### Timeseries

Usage and reliability as a series over time, for a window of days.

Create an instance: `SdkEntity timeseries = client.timeseries(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Example: Load

```java
Object timeseries = client.timeseries(null).load(null, null);
```


### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Create an instance: `SdkEntity usageSummary = client.usageSummary(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `avoided_tokens` | `Long` |  |
| `by_action` | `Map<String, Object>` |  |
| `bytes_included` | `Long` |  |
| `bytes_used` | `Long` |  |
| `equivalent_savings_microusd` | `Map<String, Object>` |  |
| `estimated_provider_spend_microusd` | `Long` |  |
| `estimated_saved_microusd` | `Long` |  |
| `observed_tokens` | `Long` |  |
| `period_end` | `String` |  |
| `period_start` | `String` |  |
| `plan_tier` | `String` |  |

#### Example: Load

```java
Object usageSummary = client.usageSummary(null).load(null, null);
```


### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Create an instance: `SdkEntity workspacePolicy = client.workspacePolicy(null);`

#### Operations

| Method | Description |
| --- | --- |
| `load(match, null)` | Load a single entity by match criteria. |
| `update(data, null)` | Update an existing entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `enabled_actions` | `List<Object>` |  |
| `mode` | `String` |  |
| `pinned_client_version` | `String` |  |
| `required_metrics` | `Boolean` |  |

#### Example: Load

```java
Object workspacePolicy = client.workspacePolicy(null).load(null, null);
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

Features are the extension mechanism. A feature is a Java class extending `BaseFeature`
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

### Data as maps

The Java SDK uses a loose object model — `Map<String, Object>` throughout —
rather than a bespoke typed class per endpoint. This mirrors the dynamic
nature of the API and keeps the SDK flexible: no regeneration is needed when
the API schema changes.

Use `Helpers.toMapAny(value)` to safely coerce a value to a
`Map<String, Object>`. A `CodagTypes.java` module of reference
`record` types is also generated for editor documentation.

### Project structure

```
java/
├── pom.xml                     -- Maven project (compiles core/, utility/, feature/, entity/)
├── core/                       -- Main SDK client, config, entity base, error type
├── entity/                     -- Entity implementations
├── feature/                    -- Feature implementations
├── utility/                    -- Utility functions and the vendored struct library
└── test/                       -- JUnit test suites
```

The main client class (`CodagSDK`, package `voxgig.codagsdk.core`)
exposes the entity accessors. Reference entity or utility types directly only
when needed.

### Entity state

Entity instances are stateful. After a successful `load`, the entity
stores the returned data and match criteria internally.

```java
SdkEntity timeseries = client.timeseries(null);
timeseries.load(null, null);

// timeseries.data() now returns the timeseries data from the last load
// timeseries.match() returns the last match criteria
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
