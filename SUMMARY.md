# Codag Agent Cost API

Codag cuts what coding agents spend on large tool results: its CLI attaches to Claude Code and Codex and has them read the evidence in a log or a test run instead of all of it. This SDK covers Codag&#39;s hosted API, the one its CLI speaks: reduce one tool result, record contentless metrics, and read usage and estimated savings, reliability, the trial report, model prices, the workspace policy and the service status.

## Start here

This guide introduces the API, the client libraries, and the companion tools in this repository. Start with the API capabilities, choose a client for your application, and use the linked reference when you need exact request and response details.

The selected API surface contains 11 entities and 12 HTTP routes. There are 10 SDK targets and 2 companion tools.

An entity groups related API operations. An operation can have several routes with different inputs or authentication requirements. The SDK exposes the entity and its operations using the conventions of the selected language.

## What the API provides

### [ActionEnvelope](docs/api/action_envelope.html)

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

Results: Reduction or conservative passthrough decision.

SDK operations: `create`.

### [Breakdown](docs/api/breakdown.html)

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

Results: Attributed contentless aggregates.

SDK operations: `load`.

### [Health](docs/api/health.html)

Whether the API is up. Needs no key.

Results: Liveness.

SDK operations: `load`.

### [MetricsBatch](docs/api/metrics_batch.html)

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

Results: Accepted event count.

SDK operations: `create`.

### [ModelPrice](docs/api/model_price.html)

The public model prices Codag&#39;s dollar estimates use, per provider and model pattern, in dollars per million tokens.

Results: Attributed public model-price catalog.

SDK operations: `list`.

### [Reliability](docs/api/reliability.html)

How reductions ran over a window of days, failures that fell back to the original output included.

Results: Reduction and fail-open reliability.

SDK operations: `load`.

### [Report](docs/api/report.html)

The savings report for the workspace&#39;s trial.

Results: Trial savings report and explicit upgrade choices.

SDK operations: `load`.

### [Status](docs/api/status.html)

The release status of Codag&#39;s reducer and its optimizations.

Results: Reducer and optimization release status.

SDK operations: `load`.

### [Timeseries](docs/api/timeseries.html)

Usage and reliability as a series over time, for a window of days.

Results: Contentless usage and reliability time series.

SDK operations: `load`.

### [UsageSummary](docs/api/usage_summary.html)

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

Results: Current billing-period savings summary.

SDK operations: `load`.

### [WorkspacePolicy](docs/api/workspace_policy.html)

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

Results: Effective workspace policy.

SDK operations: `load`, `update`.

### Route map

Use this map to locate a capability. Consult the entity reference before supplying request data; routes for the same operation can require different fields.

| Entity | SDK operation | HTTP route | Authentication |
| --- | --- | --- | --- |
| [ActionEnvelope](docs/api/action_envelope.html) | `create` | `POST /v1/actions/reduce` | Required |
| [Breakdown](docs/api/breakdown.html) | `load` | `GET /v1/usage/breakdown` | Required |
| [Health](docs/api/health.html) | `load` | `GET /health` | Not required |
| [MetricsBatch](docs/api/metrics_batch.html) | `create` | `POST /v1/metrics/batch` | Required |
| [ModelPrice](docs/api/model_price.html) | `list` | `GET /v1/model-prices` | Required |
| [Reliability](docs/api/reliability.html) | `load` | `GET /v1/usage/reliability` | Required |
| [Report](docs/api/report.html) | `load` | `GET /v1/trials/report` | Required |
| [Status](docs/api/status.html) | `load` | `GET /v1/service/status` | Required |
| [Timeseries](docs/api/timeseries.html) | `load` | `GET /v1/usage/timeseries` | Required |
| [UsageSummary](docs/api/usage_summary.html) | `load` | `GET /v1/usage/summary` | Required |
| [WorkspacePolicy](docs/api/workspace_policy.html) | `load` | `GET /v1/workspace/policy` | Required |
| [WorkspacePolicy](docs/api/workspace_policy.html) | `update` | `PUT /v1/workspace/policy` | Required |

## Connect to the API

- API server: `https://api.codag.ai`

The default credential is sent in the `Authorization` header with the `Bearer` prefix.

Check authentication for the route you plan to call. A route that declares no authentication can be used without credentials; this does not change the requirements of other routes. Keep credentials in environment variables or a configured secret provider, and keep them out of source control and logs.

## Make a first request

1. Choose the API server and an operation that matches your task.
2. Check the operation’s required input and authentication. Use values valid for your account and environment.
3. Send one request and inspect the returned data before adding retries, concurrency, or a larger batch.

A read request without required parameters or authentication is `GET /health`. For example:

```sh
curl --fail-with-body --silent --show-error 'https://api.codag.ai/health'
```

Inspect the response using the [Health](docs/api/health.html) reference. This checks the public route; authenticated operations need their own credentials and request data.

For an SDK call, install or build the chosen client, create a client instance with its documented configuration, and call the required entity operation. Language references describe the argument shape, asynchronous behaviour, and returned values.

## Choose an SDK

Choose the language already used by your application or service. The clients represent the same API model, while package setup, naming, and return types follow each language. Check the selected client’s reference and tests before integrating it into an existing application.

| Client | Repository directory | Distribution |
| --- | --- | --- |
| [C#](docs/sdks/csharp.html) | `csharp/` | Build from source |
| [Go](docs/sdks/go.html) | `go/` | Build from source |
| [Java](docs/sdks/java.html) | `java/` | Build from source |
| [Lua](docs/sdks/lua.html) | `lua/` | Build from source |
| [PHP](docs/sdks/php.html) | `php/` | Build from source |
| [Postman collections](docs/sdks/postman.html) | `postman/` | Build from source |
| [Python](docs/sdks/py.html) | `py/` | Build from source |
| [Ruby](docs/sdks/rb.html) | `rb/` | Build from source |
| [Swift](docs/sdks/swift.html) | `swift/` | Build from source |
| [TypeScript](docs/sdks/ts.html) | `ts/` | Build from source |

Build-from-source entries are not marked as published in the project model. Follow the build instructions in that target’s README, then consume the resulting package using your language’s local dependency mechanism. Published entries give the installation command recorded for that client.

## Companion tools

These targets provide another way to use the API. Their available commands or tools can cover a smaller set of operations than the client libraries.

### [Go CLI](docs/tools/go-cli.html)

Use the command-line interface for shell-based tasks and scripts.

Repository directory: `go-cli/`. Not published. Build from the go-cli directory.


### [Go MCP server](docs/tools/go-mcp.html)

Use the MCP server to expose supported API operations to an MCP client.

Repository directory: `go-mcp/`. Not published. Build from the go-mcp directory.

- `codag_list`: List records for an entity. Supported entities: `model_price`.
- `codag_load`: Load one record for an entity. Supported entities: `breakdown`, `health`, `reliability`, `report`, `status`, `timeseries`, `usage_summary`, `workspace_policy`.

## Operational features

Features supply behaviour around API calls, such as request handling, diagnostics, or local testing. Inclusion in this project does not mean a feature is enabled at runtime. Check the selected SDK’s supported features and configuration defaults, then enable the behaviour your application needs.

- [`debug`](docs/features/debug.html): Request/response capture ring buffer for debugging
- [`idempotency`](docs/features/idempotency.html): Idempotency keys for safe retries of mutating operations
- [`metrics`](docs/features/metrics.html): Statistics capture: per-operation counters and latency
- [`paging`](docs/features/paging.html): Pagination signals for list operations
- [`ratelimit`](docs/features/ratelimit.html): Client-side rate limiting via a token bucket
- [`retry`](docs/features/retry.html): Automatic retry of transient failures with exponential backoff
- [`secrets`](docs/features/secrets.html): Secret access: resolve the API credential through a provider chain, and exchange a refresh token or client credentials for short-lived access tokens
- [`test`](docs/features/test.html): In-memory mock transport for testing without a live server
- [`timeout`](docs/features/timeout.html): Per-request timeout with transport abort

Start with the default client configuration. Add request limits and diagnostics as needed, test error paths, and review retry behaviour before using operations that change data. A retry can repeat an operation unless the API provides a suitable guarantee.

## Continue with the documentation

- Follow the [first-call guide](docs/guides/first-call.html) for the setup sequence.
- Read the [authentication guide](docs/guides/authentication.html) before using protected routes.
- Use the [API reference](docs/api/index.html) for request schemas, response formats, and status codes.
- Check the chosen SDK or companion tool reference for its configuration and supported operations.

