# Codag SDK utility registration
require_relative '../core/utility_type'
require_relative 'clean'
require_relative 'done'
require_relative 'make_error'
require_relative 'feature_add'
require_relative 'feature_hook'
require_relative 'feature_init'
require_relative 'fetcher'
require_relative 'make_fetch_def'
require_relative 'make_context'
require_relative 'make_options'
require_relative 'make_request'
require_relative 'make_response'
require_relative 'make_result'
require_relative 'make_point'
require_relative 'make_spec'
require_relative 'make_url'
require_relative 'param'
require_relative 'prepare_auth'
require_relative 'prepare_body'
require_relative 'prepare_headers'
require_relative 'prepare_method'
require_relative 'prepare_params'
require_relative 'prepare_path'
require_relative 'prepare_query'
require_relative 'graphql'
require_relative 'result_basic'
require_relative 'result_body'
require_relative 'result_headers'
require_relative 'transform_request'
require_relative 'transform_response'
require_relative 'codec/index'

CodagUtility.registrar = ->(u) {
  u.clean = CodagUtilities::Clean
  u.clean_add = CodagUtilities::CleanAdd
  u.clean_secret = CodagUtilities::CleanSecret
  u.clean_explain = CodagUtilities::CleanExplain
  u.done = CodagUtilities::Done
  u.make_error = CodagUtilities::MakeError
  u.feature_add = CodagUtilities::FeatureAdd
  u.feature_hook = CodagUtilities::FeatureHook
  u.feature_init = CodagUtilities::FeatureInit
  u.fetcher = CodagUtilities::Fetcher
  u.make_fetch_def = CodagUtilities::MakeFetchDef
  u.make_context = CodagUtilities::MakeContext
  u.make_options = CodagUtilities::MakeOptions
  u.make_request = CodagUtilities::MakeRequest
  u.make_response = CodagUtilities::MakeResponse
  u.make_result = CodagUtilities::MakeResult
  u.make_point = CodagUtilities::MakePoint
  u.make_spec = CodagUtilities::MakeSpec
  u.make_url = CodagUtilities::MakeUrl
  u.param = CodagUtilities::Param
  u.prepare_auth = CodagUtilities::PrepareAuth
  u.prepare_body = CodagUtilities::PrepareBody
  u.prepare_headers = CodagUtilities::PrepareHeaders
  u.prepare_method = CodagUtilities::PrepareMethod
  u.prepare_params = CodagUtilities::PrepareParams
  u.prepare_path = CodagUtilities::PreparePath
  u.prepare_query = CodagUtilities::PrepareQuery
  u.graphql_body = CodagUtilities::GraphqlBody
  u.graphql_errors = CodagUtilities::GraphqlErrors
  u.result_basic = CodagUtilities::ResultBasic
  u.result_body = CodagUtilities::ResultBody
  u.result_headers = CodagUtilities::ResultHeaders
  u.transform_request = CodagUtilities::TransformRequest
  u.transform_response = CodagUtilities::TransformResponse
  # The body codecs this SDK was generated with; see codec/index.
  u.codec = CodagUtilities::CODEC
  u.multipart_boundary = CodagUtilities::CODEC["multipart_boundary"]
}
