# WorkspacePolicy entity test

require "minitest/autorun"
require "json"
require_relative "../Codag_sdk"
require_relative "runner"

class Codag::WorkspacePolicyEntityTest < Minitest::Test
  # main.kit.test.live.strict is true (the default is true): a live
  # request that fails, or a live test missing an input it needs,
  # fails the test.
  # An account with no record for a test to read skips it either way.
  LIVE_STRICT = true

  def test_create_instance
    testsdk = CodagSDK.test(nil, nil)
    ent = testsdk.WorkspacePolicy(nil)
    assert !ent.nil?
  end

  def test_validate
    cfg = CodagConfig.shared_config
    unless cfg["feature"].is_a?(Hash) && cfg["feature"].key?("validate")
      skip("feature not present in this SDK: validate")
    end
    client = CodagSDK.test(nil, { "feature" => { "validate" => { "active" => true } } })
    err = assert_raises(StandardError) do
      client.WorkspacePolicy(nil).load({ "mode" => 1 }, nil)
    end
    assert_equal "validate_failed", err.code
  end

  def test_basic_flow
    setup = workspace_policy_basic_setup(nil)
    # Per-op sdk-test-control.json skip.
    _live = setup[:live] || false
    ["update", "load"].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "workspace_policy." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    if setup[:live] && ENV["VOXGIG_GETONLY_GUARD"] == "TRUE"
      puts "LIVE STEP {\"id\":\"workspace_policy.update.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs PUT /v1/workspace/policy\"}"
    client = setup[:client]

    # Bootstrap entity data from existing test data.
    workspace_policy_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.workspace_policy")))
    workspace_policy_ref01_data = nil
    if workspace_policy_ref01_data_raw.length > 0
      workspace_policy_ref01_data = Helpers.to_map(workspace_policy_ref01_data_raw[0][1])
    end

    Runner.live_pace if setup[:live]
    # LOAD
    workspace_policy_ref01_ent = client.WorkspacePolicy(nil)
    workspace_policy_ref01_match_dt0 = {}
    workspace_policy_ref01_data_dt0_loaded = workspace_policy_ref01_ent.load(workspace_policy_ref01_match_dt0, nil)
    assert !workspace_policy_ref01_data_dt0_loaded.nil?

      return
    end

    client = setup[:client]

    # Bootstrap entity data from existing test data.
    workspace_policy_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.workspace_policy")))
    workspace_policy_ref01_data = nil
    if workspace_policy_ref01_data_raw.length > 0
      workspace_policy_ref01_data = Helpers.to_map(workspace_policy_ref01_data_raw[0][1])
    end

    Runner.live_pace if setup[:live]
    # UPDATE
    workspace_policy_ref01_ent = client.WorkspacePolicy(nil)
    workspace_policy_ref01_data_up0_up = {
    }

    workspace_policy_ref01_markdef_up0_name = "mode"
    workspace_policy_ref01_markdef_up0_value = "Mark01-workspace_policy_ref01_#{setup[:now]}"
    workspace_policy_ref01_data_up0_up[workspace_policy_ref01_markdef_up0_name] = workspace_policy_ref01_markdef_up0_value

    workspace_policy_ref01_resdata_up0_result = workspace_policy_ref01_ent.update(workspace_policy_ref01_data_up0_up, nil)
    workspace_policy_ref01_resdata_up0 = Helpers.to_map(workspace_policy_ref01_resdata_up0_result.respond_to?(:data_get) ? workspace_policy_ref01_resdata_up0_result.data_get : workspace_policy_ref01_resdata_up0_result)
    assert !workspace_policy_ref01_resdata_up0.nil?
    assert_equal workspace_policy_ref01_resdata_up0[workspace_policy_ref01_markdef_up0_name], workspace_policy_ref01_markdef_up0_value

    Runner.live_pace if setup[:live]
    # LOAD
    workspace_policy_ref01_match_dt0 = {}
    workspace_policy_ref01_data_dt0_loaded = workspace_policy_ref01_ent.load(workspace_policy_ref01_match_dt0, nil)
    assert !workspace_policy_ref01_data_dt0_loaded.nil?

  end
end

def workspace_policy_basic_setup(extra)
  Runner.load_env_local

  entity_data_file = File.join(__dir__, "..", "..", ".sdk", "test", "entity", "workspace_policy", "WorkspacePolicyTestData.json")
  entity_data_source = File.read(entity_data_file, encoding: "UTF-8")
  entity_data = JSON.parse(entity_data_source)

  options = {}
  options["entity"] = entity_data["existing"]

  client = CodagSDK.test(options, extra)

  # Generate idmap via transform.
  idmap = Vs.transform(
    ["workspace_policy01", "workspace_policy02", "workspace_policy03"],
    {
      "`$PACK`" => ["", {
        "`$KEY`" => "`$COPY`",
        "`$VAL`" => ["`$FORMAT`", "upper", "`$COPY`"],
      }],
    }
  )

  # Whether *_ENTID supplied the idmap, read before env_override consumes
  # it: without it, the ids a live flow binds are the fixture's synthetic ones.
  entid_env_raw = ENV["CODAG_TEST_WORKSPACE_POLICY_ENTID"]
  idmap_overridden = !entid_env_raw.nil? && entid_env_raw.strip.start_with?("{")

  env = Runner.env_override({
    "CODAG_TEST_WORKSPACE_POLICY_ENTID" => idmap,
    "CODAG_TEST_LIVE" => "FALSE",
    "CODAG_TEST_EXPLAIN" => "FALSE",
    "CODAG_APIKEY" => "",
  })

  idmap_resolved = Helpers.to_map(
    env["CODAG_TEST_WORKSPACE_POLICY_ENTID"])
  if idmap_resolved.nil?
    idmap_resolved = Helpers.to_map(idmap)
  end

  if env["CODAG_TEST_LIVE"] == "TRUE"
    merged_opts = Vs.merge([
      # FIRST, so the generated fields below win: sdk-test-control.json's
      # test.client.options adds to the live client, it does not redirect it.
      Runner.live_client_options,
      {
        "apikey" => env["CODAG_APIKEY"],
      },
      extra || {},
    ])
    client = CodagSDK.new(Helpers.to_map(merged_opts))
  end

  live = env["CODAG_TEST_LIVE"] == "TRUE"
  {
    client: client,
    data: entity_data,
    idmap: idmap_resolved,
    env: env,
    explain: env["CODAG_TEST_EXPLAIN"] == "TRUE",
    live: live,
    synthetic_only: live && !idmap_overridden,
    now: (Time.now.to_f * 1000).to_i,
  }
end
