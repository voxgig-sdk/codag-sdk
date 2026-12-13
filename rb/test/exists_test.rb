# Codag SDK exists test

require "minitest/autorun"
require_relative "../Codag_sdk"

class ExistsTest < Minitest::Test
  def test_create_test_sdk
    testsdk = CodagSDK.test(nil, nil)
    assert !testsdk.nil?
  end
end
