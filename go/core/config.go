package core

import (
	"sync"
)

// MakeConfig builds a fresh, fully materialised config map. Every call
// rebuilds the whole structure, so prefer SharedConfig unless you need a
// private copy you intend to mutate.
func MakeConfig() map[string]any {
	return map[string]any{
		"main": map[string]any{
			"name": "Codag",
			"slug": "codag",
			"version": "0.0.1",
			"target": "go",
		},
		"feature": map[string]any{
			"debug": map[string]any{
				"options": map[string]any{
					"active": false,
					"max": 100,
					"redact": []any{
						"authorization",
						"cookie",
						"set-cookie",
						"api-key",
						"apikey",
						"x-api-key",
						"idempotency-key",
					},
					"trace": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"onEntry": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"idempotency": map[string]any{
				"options": map[string]any{
					"active": false,
					"header": "Idempotency-Key",
					"methods": []any{
						"POST",
						"PUT",
						"PATCH",
						"DELETE",
					},
					"ops": []any{
						"create",
						"update",
						"remove",
					},
				},
				"optspec": map[string]any{
					"keygen": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"metrics": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"sink": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"paging": map[string]any{
				"options": map[string]any{
					"active": false,
					"afterVar": "after",
					"cursorParam": "cursor",
					"firstVar": "first",
					"limitParam": "limit",
					"next": "auto",
					"pageParam": "page",
					"startPage": 1,
				},
				"optspec": map[string]any{
					"limit": "`$NUMBER`",
					"ops": "`$LIST`",
				},
				"strict": true,
				"transport": "none",
			},
			"ratelimit": map[string]any{
				"options": map[string]any{
					"active": false,
					"rate": 5,
				},
				"optspec": map[string]any{
					"burst": "`$NUMBER`",
					"now": "`$FUNCTION`",
					"sleep": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
			"retry": map[string]any{
				"options": map[string]any{
					"active": false,
					"factor": 2,
					"maxDelay": 2000,
					"minDelay": 50,
					"retries": 2,
					"statuses": []any{
						408,
						425,
						429,
						500,
						502,
						503,
						504,
					},
				},
				"optspec": map[string]any{
					"jitter": "`$BOOLEAN`",
					"sleep": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
			"secrets": map[string]any{
				"options": map[string]any{
					"active": false,
					"cache": true,
					"exchange": map[string]any{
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
						"statuses": []any{
							401,
						},
						"url": "",
					},
					"name": "apikey",
					"providers": []any{},
				},
				"optspec": map[string]any{
					"exchange": map[string]any{
						"`$OPEN`": true,
						"url": []any{
							"`$NOF`",
							map[string]any{
								"min": 1,
							},
							[]any{
								"`$EXACT`",
								"",
							},
							[]any{
								"`$LIKE`",
								"^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]",
							},
							"`$NIL`",
						},
					},
				},
				"strict": true,
				"transport": "wrap",
			},
			"test": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"binary": "`$MAP`",
					"entity": "`$MAP`",
					"net": "`$MAP`",
				},
				"strict": true,
				"transport": "base",
			},
			"timeout": map[string]any{
				"options": map[string]any{
					"active": false,
					"ms": 30000,
				},
				"optspec": map[string]any{
					"clearTimer": "`$FUNCTION`",
					"now": "`$FUNCTION`",
					"setTimer": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
		},
		"options": map[string]any{
			"base": "https://api.codag.ai",
			"auth": map[string]any{
				"prefix": "Bearer",
			},
			"headers": map[string]any{
				"content-type": "application/json",
			},
			"entity": map[string]any{
				"action_envelope": map[string]any{},
				"breakdown": map[string]any{},
				"health": map[string]any{},
				"metrics_batch": map[string]any{},
				"model_price": map[string]any{},
				"reliability": map[string]any{},
				"report": map[string]any{},
				"status": map[string]any{},
				"timeseries": map[string]any{},
				"usage_summary": map[string]any{},
				"workspace_policy": map[string]any{},
			},
		},
		"entity": map[string]any{
			"action_envelope": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "action_id",
						"title": "Action Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "client_version",
						"title": "Client Version",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "content",
						"title": "Content",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "decision",
						"title": "Decision",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "harness",
						"title": "Harness",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "intent",
						"title": "Intent",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "kind",
						"title": "Kind",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "model",
						"title": "Model",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "provider",
						"title": "Provider",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "reason",
						"title": "Reason",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "result",
						"title": "Result",
						"type": "`$STRING`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$STRING`",
							},
						},
					},
					map[string]any{
						"name": "retrieval_handle",
						"title": "Retrieval Handle",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "selectors",
						"title": "Selectors",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "session_id",
						"title": "Session Id",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "task",
						"title": "Task",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "tool",
						"title": "Tool",
						"type": "`$OBJECT`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$OBJECT`",
							},
						},
					},
					map[string]any{
						"name": "usage",
						"title": "Usage",
						"type": "`$OBJECT`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "action_envelope",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/actions/reduce",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "actions",
									},
									map[string]any{
										"lit": "reduce",
									},
								},
								"parts": []any{
									"v1",
									"actions",
									"reduce",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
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
										"tool": "`reqdata.tool`",
									},
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.actions",
				},
			},
			"breakdown": map[string]any{
				"fields": []any{},
				"name": "breakdown",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/breakdown",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "breakdown",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"breakdown",
								},
								"rename": map[string]any{
									"query": map[string]any{
										"days": "days",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "days",
											"orig": "days",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 30,
										},
										map[string]any{
											"name": "dimension",
											"orig": "dimension",
											"type": "`$STRING`",
											"kind": "query",
											"example": "action",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.usage",
				},
			},
			"health": map[string]any{
				"fields": []any{},
				"name": "health",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/health",
								"segments": []any{
									map[string]any{
										"lit": "health",
									},
								},
								"parts": []any{
									"health",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "none",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"metrics_batch": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "accepted",
						"title": "Accepted",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "events",
						"title": "Events",
						"type": "`$ARRAY`",
						"op": map[string]any{
							"create": map[string]any{
								"req": true,
								"type": "`$ARRAY`",
							},
						},
					},
				},
				"name": "metrics_batch",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/metrics/batch",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "metrics",
									},
									map[string]any{
										"lit": "batch",
									},
								},
								"parts": []any{
									"v1",
									"metrics",
									"batch",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"events": "`reqdata.event`",
									},
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.metrics",
				},
			},
			"model_price": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "as_of",
						"title": "As Of",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "cache_write_basis",
						"title": "Cache Write Basis",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "cache_write_usd_per_mtok",
						"title": "Cache Write Usd Per Mtok",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "cached_input_usd_per_mtok",
						"title": "Cached Input Usd Per Mtok",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "input_usd_per_mtok",
						"title": "Input Usd Per Mtok",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "model_pattern",
						"title": "Model Pattern",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "output_usd_per_mtok",
						"title": "Output Usd Per Mtok",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "price_valid_through",
						"title": "Price Valid Through",
						"type": "`$STRING`",
						"format": "date",
					},
					map[string]any{
						"name": "provider",
						"title": "Provider",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "source_url",
						"title": "Source Url",
						"type": "`$STRING`",
						"format": "uri",
					},
				},
				"name": "model_price",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/model-prices",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "model-prices",
									},
								},
								"parts": []any{
									"v1",
									"model-prices",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.models`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"reliability": map[string]any{
				"fields": []any{},
				"name": "reliability",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/reliability",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "reliability",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"reliability",
								},
								"rename": map[string]any{
									"query": map[string]any{
										"days": "days",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "days",
											"orig": "days",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 30,
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.usage",
				},
			},
			"report": map[string]any{
				"fields": []any{},
				"name": "report",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/trials/report",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "trials",
									},
									map[string]any{
										"lit": "report",
									},
								},
								"parts": []any{
									"v1",
									"trials",
									"report",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.trials",
				},
			},
			"status": map[string]any{
				"fields": []any{},
				"name": "status",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/service/status",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "service",
									},
									map[string]any{
										"lit": "status",
									},
								},
								"parts": []any{
									"v1",
									"service",
									"status",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.service",
				},
			},
			"timeseries": map[string]any{
				"fields": []any{},
				"name": "timeseries",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/timeseries",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "timeseries",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"timeseries",
								},
								"rename": map[string]any{
									"query": map[string]any{
										"days": "days",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "days",
											"orig": "days",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 30,
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.usage",
				},
			},
			"usage_summary": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "avoided_tokens",
						"title": "Avoided Tokens",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "by_action",
						"title": "By Action",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "bytes_included",
						"title": "Bytes Included",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "bytes_used",
						"title": "Bytes Used",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "equivalent_savings_microusd",
						"title": "Equivalent Savings Microusd",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "estimated_provider_spend_microusd",
						"title": "Estimated Provider Spend Microusd",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "estimated_saved_microusd",
						"title": "Estimated Saved Microusd",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "observed_tokens",
						"title": "Observed Tokens",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "period_end",
						"title": "Period End",
						"type": "`$STRING`",
						"req": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "period_start",
						"title": "Period Start",
						"type": "`$STRING`",
						"req": true,
						"format": "date-time",
					},
					map[string]any{
						"name": "plan_tier",
						"title": "Plan Tier",
						"type": "`$STRING`",
						"req": true,
					},
				},
				"name": "usage_summary",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/summary",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "summary",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"summary",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.usage",
				},
			},
			"workspace_policy": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "enabled_actions",
						"title": "Enabled Actions",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "mode",
						"title": "Mode",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "pinned_client_version",
						"title": "Pinned Client Version",
						"type": "`$STRING`",
					},
					map[string]any{
						"name": "required_metrics",
						"title": "Required Metrics",
						"type": "`$BOOLEAN`",
						"req": true,
					},
				},
				"name": "workspace_policy",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/workspace/policy",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "workspace",
									},
									map[string]any{
										"lit": "policy",
									},
								},
								"parts": []any{
									"v1",
									"workspace",
									"policy",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"update": map[string]any{
						"input": "data",
						"name": "update",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "PUT",
								"orig": "/v1/workspace/policy",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "workspace",
									},
									map[string]any{
										"lit": "policy",
									},
								},
								"parts": []any{
									"v1",
									"workspace",
									"policy",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"enabled_actions": "`reqdata.enabled_action`",
										"mode": "`reqdata.mode`",
										"pinned_client_version": "`reqdata.pinned_client_version`",
										"required_metrics": "`reqdata.required_metric`",
									},
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.workspace",
				},
			},
		},
		"servers": []any{
			map[string]any{
				"name": "0",
				"url": "https://api.codag.ai",
			},
		},
		"needs": []any{
			"apikey",
		},
		"schemes": []any{
			map[string]any{
				"name": "bearerAuth",
				"kind": "key",
				"credential": []any{},
				"needs": []any{
					"apikey",
				},
				"auth": map[string]any{
					"prefix": "Bearer",
				},
			},
		},
	}
}

// The plugin definitions the model selected per feature, as []any so a
// feature package can consume them without core naming its types. Empty
// when no active feature declares active plugin groups for this target.
var featurePlugins = map[string][]any{
}

// FeaturePlugins is the definitions list for one feature's chain.
func FeaturePlugins(name string) []any {
	return featurePlugins[name]
}

var (
	sharedConfigOnce sync.Once
	sharedConfigVal  map[string]any
)

// SharedConfig returns the process-wide config, built once on first use.
// The SDK reads the config on every request and never writes to it, so one
// instance is shared by every client rather than rebuilt per client.
//
// The returned map is shared: treat it as read-only. Callers that need to
// mutate should use MakeConfig, which always returns a fresh copy.
func SharedConfig() map[string]any {
	sharedConfigOnce.Do(func() {
		sharedConfigVal = MakeConfig()
	})
	return sharedConfigVal
}

func makeFeature(name string) Feature {
	switch name {
	case "debug":
		if NewDebugFeatureFunc != nil {
			return NewDebugFeatureFunc()
		}
	case "idempotency":
		if NewIdempotencyFeatureFunc != nil {
			return NewIdempotencyFeatureFunc()
		}
	case "metrics":
		if NewMetricsFeatureFunc != nil {
			return NewMetricsFeatureFunc()
		}
	case "paging":
		if NewPagingFeatureFunc != nil {
			return NewPagingFeatureFunc()
		}
	case "ratelimit":
		if NewRatelimitFeatureFunc != nil {
			return NewRatelimitFeatureFunc()
		}
	case "retry":
		if NewRetryFeatureFunc != nil {
			return NewRetryFeatureFunc()
		}
	case "secrets":
		if NewSecretsFeatureFunc != nil {
			return NewSecretsFeatureFunc()
		}
	case "test":
		if NewTestFeatureFunc != nil {
			return NewTestFeatureFunc()
		}
	case "timeout":
		if NewTimeoutFeatureFunc != nil {
			return NewTimeoutFeatureFunc()
		}
	default:
		if NewBaseFeatureFunc != nil {
			return NewBaseFeatureFunc()
		}
	}
	return nil
}
