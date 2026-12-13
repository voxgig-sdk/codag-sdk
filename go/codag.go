// Package voxgigcodagsdk: Unofficial generated Go SDK for the Codag Agent Cost public API. Not affiliated with or endorsed by the upstream API provider.
package voxgigcodagsdk

import (
	"github.com/voxgig-sdk/codag-sdk/go/core"
	"github.com/voxgig-sdk/codag-sdk/go/entity"
	"github.com/voxgig-sdk/codag-sdk/go/feature"
	_ "github.com/voxgig-sdk/codag-sdk/go/utility"
)

// Type aliases preserve external API.
type CodagSDK = core.CodagSDK
type Context = core.Context
type Utility = core.Utility
type Feature = core.Feature
type Entity = core.Entity
type CodagEntityBase = core.CodagEntityBase

// Deprecated: use CodagEntityBase.
type CodagEntity = core.CodagEntityBase

type StreamItem = core.StreamItem
type FetcherFunc = core.FetcherFunc
type Spec = core.Spec
type Result = core.Result
type Response = core.Response
type Operation = core.Operation
type Control = core.Control
type CodagError = core.CodagError
type BinarySource = core.BinarySource
type ParamDef = core.ParamDef

// BaseFeature from feature package.
type BaseFeature = feature.BaseFeature

func init() {
	core.NewBaseFeatureFunc = func() core.Feature {
		return feature.NewBaseFeature()
	}
	core.NewDebugFeatureFunc = func() core.Feature {
		return feature.NewDebugFeature()
	}
	core.NewIdempotencyFeatureFunc = func() core.Feature {
		return feature.NewIdempotencyFeature()
	}
	core.NewMetricsFeatureFunc = func() core.Feature {
		return feature.NewMetricsFeature()
	}
	core.NewPagingFeatureFunc = func() core.Feature {
		return feature.NewPagingFeature()
	}
	core.NewRatelimitFeatureFunc = func() core.Feature {
		return feature.NewRatelimitFeature()
	}
	core.NewRetryFeatureFunc = func() core.Feature {
		return feature.NewRetryFeature()
	}
	core.NewSecretsFeatureFunc = func() core.Feature {
		return feature.NewSecretsFeature()
	}
	core.NewTestFeatureFunc = func() core.Feature {
		return feature.NewTestFeature()
	}
	core.NewTimeoutFeatureFunc = func() core.Feature {
		return feature.NewTimeoutFeature()
	}
	core.NewActionEnvelopeEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewActionEnvelopeEntity(client, entopts)
	}
	core.NewBreakdownEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewBreakdownEntity(client, entopts)
	}
	core.NewHealthEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewHealthEntity(client, entopts)
	}
	core.NewMetricsBatchEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewMetricsBatchEntity(client, entopts)
	}
	core.NewModelPriceEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewModelPriceEntity(client, entopts)
	}
	core.NewReliabilityEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewReliabilityEntity(client, entopts)
	}
	core.NewReportEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewReportEntity(client, entopts)
	}
	core.NewStatusEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewStatusEntity(client, entopts)
	}
	core.NewTimeseriesEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewTimeseriesEntity(client, entopts)
	}
	core.NewUsageSummaryEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewUsageSummaryEntity(client, entopts)
	}
	core.NewWorkspacePolicyEntityFunc = func(client *core.CodagSDK, entopts map[string]any) core.CodagEntityBase {
		return entity.NewWorkspacePolicyEntity(client, entopts)
	}
}

// Constructor re-exports.
var NewCodagSDK = core.NewCodagSDK
var TestSDK = core.TestSDK
var NewContext = core.NewContext
var NewSpec = core.NewSpec
var NewResult = core.NewResult
var NewResponse = core.NewResponse
var NewOperation = core.NewOperation
var MakeConfig = core.MakeConfig
var SharedConfig = core.SharedConfig

// Builds the file sources a binary field or a raw body takes.
var Binary = core.BinaryMaker{}

// No-arg convenience constructors. Go has no default-argument syntax,
// so these aliases let callers write `sdk.New()` / `sdk.Test()`
// instead of `sdk.NewCodagSDK(nil)` / `sdk.TestSDK(nil, nil)`
// for the common no-options case.
func New() (*CodagSDK, error) { return NewCodagSDK(nil) }
func Test() *CodagSDK          { return TestSDK(nil, nil) }
var NewBaseFeature = feature.NewBaseFeature
var NewDebugFeature = feature.NewDebugFeature
var NewIdempotencyFeature = feature.NewIdempotencyFeature
var NewMetricsFeature = feature.NewMetricsFeature
var NewPagingFeature = feature.NewPagingFeature
var NewRatelimitFeature = feature.NewRatelimitFeature
var NewRetryFeature = feature.NewRetryFeature
var NewSecretsFeature = feature.NewSecretsFeature
var NewTestFeature = feature.NewTestFeature
var NewTimeoutFeature = feature.NewTimeoutFeature
