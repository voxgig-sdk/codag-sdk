"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const DebugFeature_1 = require("./feature/debug/DebugFeature");
const IdempotencyFeature_1 = require("./feature/idempotency/IdempotencyFeature");
const MetricsFeature_1 = require("./feature/metrics/MetricsFeature");
const PagingFeature_1 = require("./feature/paging/PagingFeature");
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const SecretsFeature_1 = require("./feature/secrets/SecretsFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    debug: DebugFeature_1.DebugFeature,
    idempotency: IdempotencyFeature_1.IdempotencyFeature,
    metrics: MetricsFeature_1.MetricsFeature,
    paging: PagingFeature_1.PagingFeature,
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    secrets: SecretsFeature_1.SecretsFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Codag',
        slug: "codag",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        debug: {
            "options": {
                "active": false,
                "max": 100,
                "redact": [
                    "authorization",
                    "cookie",
                    "set-cookie",
                    "api-key",
                    "apikey",
                    "x-api-key",
                    "idempotency-key"
                ],
                "trace": false
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "onEntry": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        idempotency: {
            "options": {
                "active": false,
                "header": "Idempotency-Key",
                "methods": [
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE"
                ],
                "ops": [
                    "create",
                    "update",
                    "remove"
                ]
            },
            "optspec": {
                "keygen": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        metrics: {
            "options": {
                "active": false
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sink": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        paging: {
            "options": {
                "active": false,
                "afterVar": "after",
                "cursorParam": "cursor",
                "firstVar": "first",
                "limitParam": "limit",
                "next": "auto",
                "pageParam": "page",
                "startPage": 1
            },
            "optspec": {
                "limit": "`$NUMBER`",
                "ops": "`$LIST`"
            },
            "strict": true,
            "transport": "none"
        },
        ratelimit: {
            "options": {
                "active": false,
                "rate": 5
            },
            "optspec": {
                "burst": "`$NUMBER`",
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
        secrets: {
            "options": {
                "active": false,
                "cache": true,
                "exchange": {
                    "active": false,
                    "clientid": "",
                    "clientsecret": "",
                    "grant": "refresh_token",
                    "method": "POST",
                    "path": "auth/token",
                    "redirect": "refuse",
                    "refresh": "",
                    "request": "refresh_token",
                    "response": "access_token",
                    "retries": 1,
                    "scope": "",
                    "statuses": [
                        401
                    ],
                    "url": ""
                },
                "name": "apikey",
                "providers": []
            },
            "optspec": {
                "exchange": {
                    "`$OPEN`": true,
                    "url": [
                        "`$NOF`",
                        {
                            "min": 1
                        },
                        [
                            "`$EXACT`",
                            ""
                        ],
                        [
                            "`$LIKE`",
                            "^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]"
                        ],
                        "`$NIL`"
                    ]
                }
            },
            "strict": true,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "binary": "`$MAP`",
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": true,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "now": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://api.codag.ai",
        auth: {
            prefix: 'Bearer',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            action_envelope: {},
            breakdown: {},
            health: {},
            metrics_batch: {},
            model_price: {},
            reliability: {},
            report: {},
            status: {},
            timeseries: {},
            usage_summary: {},
            workspace_policy: {},
        }
    };
    entity = {
        "action_envelope": {
            "fields": [
                {
                    "name": "action_id",
                    "title": "Action Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "client_version",
                    "title": "Client Version",
                    "type": "`$STRING`"
                },
                {
                    "name": "content",
                    "title": "Content",
                    "type": "`$STRING`"
                },
                {
                    "name": "decision",
                    "title": "Decision",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "harness",
                    "title": "Harness",
                    "type": "`$STRING`"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "intent",
                    "title": "Intent",
                    "type": "`$STRING`"
                },
                {
                    "name": "kind",
                    "title": "Kind",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "model",
                    "title": "Model",
                    "type": "`$STRING`"
                },
                {
                    "name": "provider",
                    "title": "Provider",
                    "type": "`$STRING`"
                },
                {
                    "name": "reason",
                    "title": "Reason",
                    "type": "`$STRING`"
                },
                {
                    "name": "result",
                    "title": "Result",
                    "type": "`$STRING`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$STRING`"
                        }
                    }
                },
                {
                    "name": "retrieval_handle",
                    "title": "Retrieval Handle",
                    "type": "`$STRING`"
                },
                {
                    "name": "selectors",
                    "title": "Selectors",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "session_id",
                    "title": "Session Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "task",
                    "title": "Task",
                    "type": "`$STRING`"
                },
                {
                    "name": "tool",
                    "title": "Tool",
                    "type": "`$OBJECT`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$OBJECT`"
                        }
                    }
                },
                {
                    "name": "usage",
                    "title": "Usage",
                    "type": "`$OBJECT`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "action_envelope",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/actions/reduce",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "actions"
                                },
                                {
                                    "lit": "reduce"
                                }
                            ],
                            "parts": [
                                "v1",
                                "actions",
                                "reduce"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "client_version": "`reqdata.client_version`",
                                    "harness": "`reqdata.harness`",
                                    "id": "`reqdata.id`",
                                    "intent": "`reqdata.intent`",
                                    "kind": "`reqdata.kind`",
                                    "model": "`reqdata.model`",
                                    "provider": "`reqdata.provider`",
                                    "result": "`reqdata.result`",
                                    "retrieval_handle": "`reqdata.retrieval_handle`",
                                    "session_id": "`reqdata.session_id`",
                                    "task": "`reqdata.task`",
                                    "tool": "`reqdata.tool`"
                                },
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.actions"
            }
        },
        "breakdown": {
            "fields": [],
            "name": "breakdown",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/breakdown",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "breakdown"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "breakdown"
                            ],
                            "rename": {
                                "query": {
                                    "days": "days"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "days",
                                        "orig": "days",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 30
                                    },
                                    {
                                        "name": "dimension",
                                        "orig": "dimension",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "action"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.usage"
            }
        },
        "health": {
            "fields": [],
            "name": "health",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/health",
                            "segments": [
                                {
                                    "lit": "health"
                                }
                            ],
                            "parts": [
                                "health"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "none",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "metrics_batch": {
            "fields": [
                {
                    "name": "accepted",
                    "title": "Accepted",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "events",
                    "title": "Events",
                    "type": "`$ARRAY`",
                    "op": {
                        "create": {
                            "req": true,
                            "type": "`$ARRAY`"
                        }
                    }
                }
            ],
            "name": "metrics_batch",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/metrics/batch",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "metrics"
                                },
                                {
                                    "lit": "batch"
                                }
                            ],
                            "parts": [
                                "v1",
                                "metrics",
                                "batch"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "events": "`reqdata.event`"
                                },
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.metrics"
            }
        },
        "model_price": {
            "fields": [
                {
                    "name": "as_of",
                    "title": "As Of",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "cache_write_basis",
                    "title": "Cache Write Basis",
                    "type": "`$STRING`"
                },
                {
                    "name": "cache_write_usd_per_mtok",
                    "title": "Cache Write Usd Per Mtok",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "cached_input_usd_per_mtok",
                    "title": "Cached Input Usd Per Mtok",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "input_usd_per_mtok",
                    "title": "Input Usd Per Mtok",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "model_pattern",
                    "title": "Model Pattern",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "output_usd_per_mtok",
                    "title": "Output Usd Per Mtok",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "price_valid_through",
                    "title": "Price Valid Through",
                    "type": "`$STRING`",
                    "format": "date"
                },
                {
                    "name": "provider",
                    "title": "Provider",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "source_url",
                    "title": "Source Url",
                    "type": "`$STRING`",
                    "format": "uri"
                }
            ],
            "name": "model_price",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/model-prices",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "model-prices"
                                }
                            ],
                            "parts": [
                                "v1",
                                "model-prices"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.models`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "reliability": {
            "fields": [],
            "name": "reliability",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/reliability",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "reliability"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "reliability"
                            ],
                            "rename": {
                                "query": {
                                    "days": "days"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "days",
                                        "orig": "days",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 30
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.usage"
            }
        },
        "report": {
            "fields": [],
            "name": "report",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/trials/report",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "trials"
                                },
                                {
                                    "lit": "report"
                                }
                            ],
                            "parts": [
                                "v1",
                                "trials",
                                "report"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.trials"
            }
        },
        "status": {
            "fields": [],
            "name": "status",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/service/status",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "service"
                                },
                                {
                                    "lit": "status"
                                }
                            ],
                            "parts": [
                                "v1",
                                "service",
                                "status"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.service"
            }
        },
        "timeseries": {
            "fields": [],
            "name": "timeseries",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/timeseries",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "timeseries"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "timeseries"
                            ],
                            "rename": {
                                "query": {
                                    "days": "days"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "days",
                                        "orig": "days",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 30
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.usage"
            }
        },
        "usage_summary": {
            "fields": [
                {
                    "name": "avoided_tokens",
                    "title": "Avoided Tokens",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "by_action",
                    "title": "By Action",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "bytes_included",
                    "title": "Bytes Included",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "bytes_used",
                    "title": "Bytes Used",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "equivalent_savings_microusd",
                    "title": "Equivalent Savings Microusd",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "estimated_provider_spend_microusd",
                    "title": "Estimated Provider Spend Microusd",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "estimated_saved_microusd",
                    "title": "Estimated Saved Microusd",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "observed_tokens",
                    "title": "Observed Tokens",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "period_end",
                    "title": "Period End",
                    "type": "`$STRING`",
                    "req": true,
                    "format": "date-time"
                },
                {
                    "name": "period_start",
                    "title": "Period Start",
                    "type": "`$STRING`",
                    "req": true,
                    "format": "date-time"
                },
                {
                    "name": "plan_tier",
                    "title": "Plan Tier",
                    "type": "`$STRING`",
                    "req": true
                }
            ],
            "name": "usage_summary",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/summary",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "summary"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "summary"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.usage"
            }
        },
        "workspace_policy": {
            "fields": [
                {
                    "name": "enabled_actions",
                    "title": "Enabled Actions",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "mode",
                    "title": "Mode",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "pinned_client_version",
                    "title": "Pinned Client Version",
                    "type": "`$STRING`"
                },
                {
                    "name": "required_metrics",
                    "title": "Required Metrics",
                    "type": "`$BOOLEAN`",
                    "req": true
                }
            ],
            "name": "workspace_policy",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/workspace/policy",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "workspace"
                                },
                                {
                                    "lit": "policy"
                                }
                            ],
                            "parts": [
                                "v1",
                                "workspace",
                                "policy"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "update": {
                    "input": "data",
                    "name": "update",
                    "points": [
                        {
                            "kind": "http",
                            "method": "PUT",
                            "orig": "/v1/workspace/policy",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "workspace"
                                },
                                {
                                    "lit": "policy"
                                }
                            ],
                            "parts": [
                                "v1",
                                "workspace",
                                "policy"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "enabled_actions": "`reqdata.enabled_action`",
                                    "mode": "`reqdata.mode`",
                                    "pinned_client_version": "`reqdata.pinned_client_version`",
                                    "required_metrics": "`reqdata.required_metric`"
                                },
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.workspace"
            }
        }
    };
    servers = [
        {
            "name": "0",
            "url": "https://api.codag.ai"
        }
    ];
    needs = ["apikey"];
    schemes = [
        {
            "name": "bearerAuth",
            "kind": "key",
            "credential": [],
            "needs": [
                "apikey"
            ],
            "auth": {
                "prefix": "Bearer"
            }
        }
    ];
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map