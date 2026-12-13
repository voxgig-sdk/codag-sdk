---
name: codag-sdk
description: "Call the Codag Agent Cost API through its generated SDK in C#, Go, Java, Lua, PHP, Python, Ruby, Swift, TypeScript: build a client, test offline with the mock client, and use its entities (ActionEnvelope, Breakdown, Health, MetricsBatch, ModelPrice, Reliability, Report, Status, Timeseries, UsageSummary, WorkspacePolicy). Use when writing or changing code that calls this API."
---

# Codag SDK

Codag cuts what coding agents spend on large tool results: its CLI attaches to Claude Code and Codex and has them read the evidence in a log or a test run instead of all of it. This SDK covers Codag's hosted API, the one its CLI speaks: reduce one tool result, record contentless metrics, and read usage and estimated savings, reliability, the trial report, model prices, the workspace policy and the service status.

## Set up

- C# (`csharp/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.TestSDK(null, null)`.
- Go (`go/`): install it with `go get github.com/voxgig-sdk/codag-sdk/go@latest`. The test client is `sdk.Test()`.
- Java (`java/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.testSDK(null, null)`.
- Lua (`lua/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `sdk.test()`.
- PHP (`php/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK::test()`.
- Python (`py/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.test()`.
- Ruby (`rb/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.test`.
- Swift (`swift/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.testSDK(nil, nil)`.
- TypeScript (`ts/`): install it from the release tag at https://github.com/voxgig-sdk/codag-sdk/tags. The test client is `CodagSDK.test()`.

## Rules

- Every entity operation returns the entity, not plain data: `list`
  returns one entity per record, and the record is read through the
  entity's data accessor.
- The test client answers from an in-memory mock, with no network and no
  credentials, so a first test needs neither.
- The client's direct method sends a request to a route no entity
  covers, and its prepare method builds the request without sending it.

## Entities

### ActionEnvelope

One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.

| Operation | Method | Route |
| --- | --- | --- |
| `create` | POST | `/v1/actions/reduce` |

### Breakdown

Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/usage/breakdown` |

### Health

Whether the API is up. Needs no key.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/health` |

### MetricsBatch

Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.

| Operation | Method | Route |
| --- | --- | --- |
| `create` | POST | `/v1/metrics/batch` |

### ModelPrice

The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/v1/model-prices` |

### Reliability

How reductions ran over a window of days, failures that fell back to the original output included.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/usage/reliability` |

### Report

The savings report for the workspace's trial.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/trials/report` |

### Status

The release status of Codag's reducer and its optimizations.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/service/status` |

### Timeseries

Usage and reliability as a series over time, for a window of days.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/usage/timeseries` |

### UsageSummary

Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/usage/summary` |

### WorkspacePolicy

How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/workspace/policy` |
| `update` | PUT | `/v1/workspace/policy` |

## Reference

Each language directory holds its own README.md, REFERENCE.md and SKILL.md.
