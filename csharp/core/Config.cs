// Codag SDK - generated model configuration and feature
// factory. GENERATED from the API model - do not edit by hand.

namespace CodagSdk;

public static class SdkConfig
{
    public static Dictionary<string, object?> MakeConfig()
    {
        return new Dictionary<string, object?>
        {
            ["main"] = new Dictionary<string, object?>
            {
                ["name"] = "Codag",
                ["slug"] = "codag",
                ["version"] = "0.0.1",
                ["target"] = "csharp",
            },
            ["feature"] = new Dictionary<string, object?>
            {
                ["debug"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["max"] = 100,
                        ["redact"] = new List<object?>
                        {
                            "authorization",
                            "cookie",
                            "set-cookie",
                            "api-key",
                            "apikey",
                            "x-api-key",
                            "idempotency-key",
                        },
                        ["trace"] = false,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["now"] = "`$FUNCTION`",
                        ["onEntry"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "none",
                },
                ["idempotency"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["header"] = "Idempotency-Key",
                        ["methods"] = new List<object?>
                        {
                            "POST",
                            "PUT",
                            "PATCH",
                            "DELETE",
                        },
                        ["ops"] = new List<object?>
                        {
                            "create",
                            "update",
                            "remove",
                        },
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["keygen"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "none",
                },
                ["metrics"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["now"] = "`$FUNCTION`",
                        ["sink"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "none",
                },
                ["paging"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["afterVar"] = "after",
                        ["cursorParam"] = "cursor",
                        ["firstVar"] = "first",
                        ["limitParam"] = "limit",
                        ["next"] = "auto",
                        ["pageParam"] = "page",
                        ["startPage"] = 1,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["limit"] = "`$NUMBER`",
                        ["ops"] = "`$LIST`",
                    },
                    ["strict"] = true,
                    ["transport"] = "none",
                },
                ["ratelimit"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["rate"] = 5,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["burst"] = "`$NUMBER`",
                        ["now"] = "`$FUNCTION`",
                        ["sleep"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "wrap",
                },
                ["retry"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["factor"] = 2,
                        ["maxDelay"] = 2000,
                        ["minDelay"] = 50,
                        ["retries"] = 2,
                        ["statuses"] = new List<object?>
                        {
                            408,
                            425,
                            429,
                            500,
                            502,
                            503,
                            504,
                        },
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["jitter"] = "`$BOOLEAN`",
                        ["sleep"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "wrap",
                },
                ["secrets"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["cache"] = true,
                        ["exchange"] = new Dictionary<string, object?>
                        {
                            ["active"] = false,
                            ["clientid"] = "",
                            ["clientsecret"] = "",
                            ["grant"] = "refresh_token",
                            ["method"] = "POST",
                            ["path"] = "auth/token",
                            ["redirect"] = "refuse",
                            ["refresh"] = "",
                            ["request"] = "refresh_token",
                            ["response"] = "access_token",
                            ["retries"] = 1,
                            ["scope"] = "",
                            ["statuses"] = new List<object?>
                            {
                                401,
                            },
                            ["url"] = "",
                        },
                        ["name"] = "apikey",
                        ["providers"] = new List<object?>(),
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["exchange"] = new Dictionary<string, object?>
                        {
                            ["`$OPEN`"] = true,
                            ["url"] = new List<object?>
                            {
                                "`$NOF`",
                                new Dictionary<string, object?>
                                {
                                    ["min"] = 1,
                                },
                                new List<object?>
                                {
                                    "`$EXACT`",
                                    "",
                                },
                                new List<object?>
                                {
                                    "`$LIKE`",
                                    "^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]",
                                },
                                "`$NIL`",
                            },
                        },
                    },
                    ["strict"] = true,
                    ["transport"] = "wrap",
                },
                ["test"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["binary"] = "`$MAP`",
                        ["entity"] = "`$MAP`",
                        ["net"] = "`$MAP`",
                    },
                    ["strict"] = true,
                    ["transport"] = "base",
                },
                ["timeout"] = new Dictionary<string, object?>
                {
                    ["options"] = new Dictionary<string, object?>
                    {
                        ["active"] = false,
                        ["ms"] = 30000,
                    },
                    ["optspec"] = new Dictionary<string, object?>
                    {
                        ["clearTimer"] = "`$FUNCTION`",
                        ["now"] = "`$FUNCTION`",
                        ["setTimer"] = "`$FUNCTION`",
                    },
                    ["strict"] = true,
                    ["transport"] = "wrap",
                },
            },
            ["options"] = new Dictionary<string, object?>
            {
                ["base"] = "https://api.codag.ai",
                ["auth"] = new Dictionary<string, object?>
                {
                    ["prefix"] = "Bearer",
                },
                ["headers"] = new Dictionary<string, object?>
                {
                    ["content-type"] = "application/json",
                },
                ["entity"] = new Dictionary<string, object?>
                {
                    ["action_envelope"] = new Dictionary<string, object?>(),
                    ["breakdown"] = new Dictionary<string, object?>(),
                    ["health"] = new Dictionary<string, object?>(),
                    ["metrics_batch"] = new Dictionary<string, object?>(),
                    ["model_price"] = new Dictionary<string, object?>(),
                    ["reliability"] = new Dictionary<string, object?>(),
                    ["report"] = new Dictionary<string, object?>(),
                    ["status"] = new Dictionary<string, object?>(),
                    ["timeseries"] = new Dictionary<string, object?>(),
                    ["usage_summary"] = new Dictionary<string, object?>(),
                    ["workspace_policy"] = new Dictionary<string, object?>(),
                },
            },
            ["entity"] = new Dictionary<string, object?>
            {
                ["action_envelope"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>
                    {
                        new Dictionary<string, object?>
                        {
                            ["name"] = "action_id",
                            ["title"] = "Action Id",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "client_version",
                            ["title"] = "Client Version",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "content",
                            ["title"] = "Content",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "decision",
                            ["title"] = "Decision",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "harness",
                            ["title"] = "Harness",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "id",
                            ["title"] = "Id",
                            ["type"] = "`$STRING`",
                            ["op"] = new Dictionary<string, object?>
                            {
                                ["create"] = new Dictionary<string, object?>
                                {
                                    ["req"] = true,
                                    ["type"] = "`$STRING`",
                                },
                            },
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "intent",
                            ["title"] = "Intent",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "kind",
                            ["title"] = "Kind",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "model",
                            ["title"] = "Model",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "provider",
                            ["title"] = "Provider",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "reason",
                            ["title"] = "Reason",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "result",
                            ["title"] = "Result",
                            ["type"] = "`$STRING`",
                            ["op"] = new Dictionary<string, object?>
                            {
                                ["create"] = new Dictionary<string, object?>
                                {
                                    ["req"] = true,
                                    ["type"] = "`$STRING`",
                                },
                            },
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "retrieval_handle",
                            ["title"] = "Retrieval Handle",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "selectors",
                            ["title"] = "Selectors",
                            ["type"] = "`$ARRAY`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "session_id",
                            ["title"] = "Session Id",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "task",
                            ["title"] = "Task",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "tool",
                            ["title"] = "Tool",
                            ["type"] = "`$OBJECT`",
                            ["op"] = new Dictionary<string, object?>
                            {
                                ["create"] = new Dictionary<string, object?>
                                {
                                    ["req"] = true,
                                    ["type"] = "`$OBJECT`",
                                },
                            },
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "usage",
                            ["title"] = "Usage",
                            ["type"] = "`$OBJECT`",
                            ["req"] = true,
                        },
                    },
                    ["id"] = new Dictionary<string, object?>
                    {
                        ["field"] = "id",
                        ["name"] = "id",
                    },
                    ["name"] = "action_envelope",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["create"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "create",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "POST",
                                    ["orig"] = "/v1/actions/reduce",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "actions",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "reduce",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "actions",
                                        "reduce",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = new Dictionary<string, object?>
                                        {
                                            ["client_version"] = "`reqdata.client_version`",
                                            ["harness"] = "`reqdata.harness`",
                                            ["id"] = "`reqdata.id`",
                                            ["intent"] = "`reqdata.intent`",
                                            ["kind"] = "`reqdata.kind`",
                                            ["model"] = "`reqdata.model`",
                                            ["provider"] = "`reqdata.provider`",
                                            ["result"] = "`reqdata.result`",
                                            ["retrieval_handle"] = "`reqdata.retrieval_handle`",
                                            ["session_id"] = "`reqdata.session_id`",
                                            ["task"] = "`reqdata.task`",
                                            ["tool"] = "`reqdata.tool`",
                                        },
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.actions",
                    },
                },
                ["breakdown"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "breakdown",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/usage/breakdown",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "usage",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "breakdown",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "usage",
                                        "breakdown",
                                    },
                                    ["rename"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new Dictionary<string, object?>
                                        {
                                            ["days"] = "days",
                                        },
                                    },
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new List<object?>
                                        {
                                            new Dictionary<string, object?>
                                            {
                                                ["name"] = "days",
                                                ["orig"] = "days",
                                                ["type"] = "`$INTEGER`",
                                                ["kind"] = "query",
                                                ["example"] = 30,
                                            },
                                            new Dictionary<string, object?>
                                            {
                                                ["name"] = "dimension",
                                                ["orig"] = "dimension",
                                                ["type"] = "`$STRING`",
                                                ["kind"] = "query",
                                                ["example"] = "action",
                                            },
                                        },
                                    },
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.usage",
                    },
                },
                ["health"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "health",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/health",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "health",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "health",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "none",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                    },
                },
                ["metrics_batch"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>
                    {
                        new Dictionary<string, object?>
                        {
                            ["name"] = "accepted",
                            ["title"] = "Accepted",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "events",
                            ["title"] = "Events",
                            ["type"] = "`$ARRAY`",
                            ["op"] = new Dictionary<string, object?>
                            {
                                ["create"] = new Dictionary<string, object?>
                                {
                                    ["req"] = true,
                                    ["type"] = "`$ARRAY`",
                                },
                            },
                        },
                    },
                    ["name"] = "metrics_batch",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["create"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "create",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "POST",
                                    ["orig"] = "/v1/metrics/batch",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "metrics",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "batch",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "metrics",
                                        "batch",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = new Dictionary<string, object?>
                                        {
                                            ["events"] = "`reqdata.event`",
                                        },
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.metrics",
                    },
                },
                ["model_price"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>
                    {
                        new Dictionary<string, object?>
                        {
                            ["name"] = "as_of",
                            ["title"] = "As Of",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "cache_write_basis",
                            ["title"] = "Cache Write Basis",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "cache_write_usd_per_mtok",
                            ["title"] = "Cache Write Usd Per Mtok",
                            ["type"] = "`$NUMBER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "cached_input_usd_per_mtok",
                            ["title"] = "Cached Input Usd Per Mtok",
                            ["type"] = "`$NUMBER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "input_usd_per_mtok",
                            ["title"] = "Input Usd Per Mtok",
                            ["type"] = "`$NUMBER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "model_pattern",
                            ["title"] = "Model Pattern",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "output_usd_per_mtok",
                            ["title"] = "Output Usd Per Mtok",
                            ["type"] = "`$NUMBER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "price_valid_through",
                            ["title"] = "Price Valid Through",
                            ["type"] = "`$STRING`",
                            ["format"] = "date",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "provider",
                            ["title"] = "Provider",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "source_url",
                            ["title"] = "Source Url",
                            ["type"] = "`$STRING`",
                            ["format"] = "uri",
                        },
                    },
                    ["name"] = "model_price",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["list"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "list",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/model-prices",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "model-prices",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "model-prices",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body.models`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                    },
                },
                ["reliability"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "reliability",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/usage/reliability",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "usage",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "reliability",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "usage",
                                        "reliability",
                                    },
                                    ["rename"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new Dictionary<string, object?>
                                        {
                                            ["days"] = "days",
                                        },
                                    },
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new List<object?>
                                        {
                                            new Dictionary<string, object?>
                                            {
                                                ["name"] = "days",
                                                ["orig"] = "days",
                                                ["type"] = "`$INTEGER`",
                                                ["kind"] = "query",
                                                ["example"] = 30,
                                            },
                                        },
                                    },
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.usage",
                    },
                },
                ["report"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "report",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/trials/report",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "trials",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "report",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "trials",
                                        "report",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.trials",
                    },
                },
                ["status"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "status",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/service/status",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "service",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "status",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "service",
                                        "status",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.service",
                    },
                },
                ["timeseries"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>(),
                    ["name"] = "timeseries",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/usage/timeseries",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "usage",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "timeseries",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "usage",
                                        "timeseries",
                                    },
                                    ["rename"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new Dictionary<string, object?>
                                        {
                                            ["days"] = "days",
                                        },
                                    },
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>
                                    {
                                        ["query"] = new List<object?>
                                        {
                                            new Dictionary<string, object?>
                                            {
                                                ["name"] = "days",
                                                ["orig"] = "days",
                                                ["type"] = "`$INTEGER`",
                                                ["kind"] = "query",
                                                ["example"] = 30,
                                            },
                                        },
                                    },
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.usage",
                    },
                },
                ["usage_summary"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>
                    {
                        new Dictionary<string, object?>
                        {
                            ["name"] = "avoided_tokens",
                            ["title"] = "Avoided Tokens",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "by_action",
                            ["title"] = "By Action",
                            ["type"] = "`$OBJECT`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "bytes_included",
                            ["title"] = "Bytes Included",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "bytes_used",
                            ["title"] = "Bytes Used",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "equivalent_savings_microusd",
                            ["title"] = "Equivalent Savings Microusd",
                            ["type"] = "`$OBJECT`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "estimated_provider_spend_microusd",
                            ["title"] = "Estimated Provider Spend Microusd",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "estimated_saved_microusd",
                            ["title"] = "Estimated Saved Microusd",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "observed_tokens",
                            ["title"] = "Observed Tokens",
                            ["type"] = "`$INTEGER`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "period_end",
                            ["title"] = "Period End",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                            ["format"] = "date-time",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "period_start",
                            ["title"] = "Period Start",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                            ["format"] = "date-time",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "plan_tier",
                            ["title"] = "Plan Tier",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                    },
                    ["name"] = "usage_summary",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/usage/summary",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "usage",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "summary",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "usage",
                                        "summary",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.usage",
                    },
                },
                ["workspace_policy"] = new Dictionary<string, object?>
                {
                    ["fields"] = new List<object?>
                    {
                        new Dictionary<string, object?>
                        {
                            ["name"] = "enabled_actions",
                            ["title"] = "Enabled Actions",
                            ["type"] = "`$ARRAY`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "mode",
                            ["title"] = "Mode",
                            ["type"] = "`$STRING`",
                            ["req"] = true,
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "pinned_client_version",
                            ["title"] = "Pinned Client Version",
                            ["type"] = "`$STRING`",
                        },
                        new Dictionary<string, object?>
                        {
                            ["name"] = "required_metrics",
                            ["title"] = "Required Metrics",
                            ["type"] = "`$BOOLEAN`",
                            ["req"] = true,
                        },
                    },
                    ["name"] = "workspace_policy",
                    ["op"] = new Dictionary<string, object?>
                    {
                        ["load"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "load",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "GET",
                                    ["orig"] = "/v1/workspace/policy",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "workspace",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "policy",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "workspace",
                                        "policy",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = "`reqdata`",
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                        ["update"] = new Dictionary<string, object?>
                        {
                            ["input"] = "data",
                            ["name"] = "update",
                            ["points"] = new List<object?>
                            {
                                new Dictionary<string, object?>
                                {
                                    ["kind"] = "http",
                                    ["method"] = "PUT",
                                    ["orig"] = "/v1/workspace/policy",
                                    ["segments"] = new List<object?>
                                    {
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "v1",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "workspace",
                                        },
                                        new Dictionary<string, object?>
                                        {
                                            ["lit"] = "policy",
                                        },
                                    },
                                    ["parts"] = new List<object?>
                                    {
                                        "v1",
                                        "workspace",
                                        "policy",
                                    },
                                    ["rename"] = new Dictionary<string, object?>(),
                                    ["transform"] = new Dictionary<string, object?>
                                    {
                                        ["req"] = new Dictionary<string, object?>
                                        {
                                            ["enabled_actions"] = "`reqdata.enabled_action`",
                                            ["mode"] = "`reqdata.mode`",
                                            ["pinned_client_version"] = "`reqdata.pinned_client_version`",
                                            ["required_metrics"] = "`reqdata.required_metric`",
                                        },
                                        ["res"] = "`body`",
                                    },
                                    ["args"] = new Dictionary<string, object?>(),
                                    ["select"] = new Dictionary<string, object?>(),
                                    ["credential"] = "required",
                                    ["response"] = new Dictionary<string, object?>
                                    {
                                        ["kind"] = "json",
                                        ["media"] = "application/json",
                                    },
                                },
                            },
                        },
                    },
                    ["relations"] = new Dictionary<string, object?>
                    {
                        ["ancestors"] = new List<object?>(),
                        ["area"] = "$.main.kit.area.workspace",
                    },
                },
            },
            ["servers"] = new List<object?>
            {
                new Dictionary<string, object?>
                {
                    ["name"] = "0",
                    ["url"] = "https://api.codag.ai",
                },
            },
            ["needs"] = new List<object?>
            {
                "apikey",
            },
            ["schemes"] = new List<object?>
            {
                new Dictionary<string, object?>
                {
                    ["name"] = "bearerAuth",
                    ["kind"] = "key",
                    ["credential"] = new List<object?>(),
                    ["needs"] = new List<object?>
                    {
                        "apikey",
                    },
                    ["auth"] = new Dictionary<string, object?>
                    {
                        ["prefix"] = "Bearer",
                    },
                },
            },
        };
    }

    private static readonly Lazy<Dictionary<string, object?>> SharedConfigVal =
        new(MakeConfig);

    // The process-wide config, built once on first use.
    //
    // The returned dictionary is SHARED: treat it as read-only. Callers that
    // need to mutate should use MakeConfig, which always returns a fresh copy.
    public static Dictionary<string, object?> SharedConfig()
    {
        return SharedConfigVal.Value;
    }

    public static List<object?> FeaturePlugins(string name)
    {
        switch (name)
        {
            default:
                return new List<object?>();
        }
    }

    public static Feature.BaseFeature MakeFeature(string name)
    {
        switch (name)
        {
            case "debug":
                return new Feature.DebugFeature();
            case "idempotency":
                return new Feature.IdempotencyFeature();
            case "metrics":
                return new Feature.MetricsFeature();
            case "paging":
                return new Feature.PagingFeature();
            case "ratelimit":
                return new Feature.RatelimitFeature();
            case "retry":
                return new Feature.RetryFeature();
            case "secrets":
                return new Feature.SecretsFeature();
            case "test":
                return new Feature.TestFeature();
            case "timeout":
                return new Feature.TimeoutFeature();
            default:
                return new Feature.BaseFeature();
        }
    }
}
