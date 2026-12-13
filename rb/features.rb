# Codag SDK feature factory

require_relative 'feature/base_feature'
require_relative 'feature/debug_feature'
require_relative 'feature/idempotency_feature'
require_relative 'feature/metrics_feature'
require_relative 'feature/paging_feature'
require_relative 'feature/ratelimit_feature'
require_relative 'feature/retry_feature'
require_relative 'feature/secrets_feature'
require_relative 'feature/test_feature'
require_relative 'feature/timeout_feature'


module CodagFeatures
  def self.make_feature(name)
    case name
    when "base"
      CodagBaseFeature.new
    when "debug"
      CodagDebugFeature.new
    when "idempotency"
      CodagIdempotencyFeature.new
    when "metrics"
      CodagMetricsFeature.new
    when "paging"
      CodagPagingFeature.new
    when "ratelimit"
      CodagRatelimitFeature.new
    when "retry"
      CodagRetryFeature.new
    when "secrets"
      CodagSecretsFeature.new
    when "test"
      CodagTestFeature.new
    when "timeout"
      CodagTimeoutFeature.new
    else
      CodagBaseFeature.new
    end
  end
end
