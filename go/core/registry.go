package core

var UtilityRegistrar func(u *Utility)

var NewBaseFeatureFunc func() Feature

var NewDebugFeatureFunc func() Feature

var NewIdempotencyFeatureFunc func() Feature

var NewMetricsFeatureFunc func() Feature

var NewPagingFeatureFunc func() Feature

var NewRatelimitFeatureFunc func() Feature

var NewRetryFeatureFunc func() Feature

var NewSecretsFeatureFunc func() Feature

var NewTestFeatureFunc func() Feature

var NewTimeoutFeatureFunc func() Feature

var NewActionEnvelopeEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewBreakdownEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewHealthEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewMetricsBatchEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewModelPriceEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewReliabilityEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewReportEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewStatusEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewTimeseriesEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewUsageSummaryEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

var NewWorkspacePolicyEntityFunc func(client *CodagSDK, entopts map[string]any) CodagEntityBase

