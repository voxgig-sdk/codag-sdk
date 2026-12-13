# ModelPrice entity test

import json
import os
import time

import pytest

from codag_sdk.utility.voxgig_struct import voxgig_struct as vs
from codag_sdk import CodagSDK
from codag_sdk.core import helpers
from codag_sdk.config import shared_config
from codag_sdk.feature.base_feature import CodagBaseFeature

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner


class _FailHook(CodagBaseFeature):
    def __init__(self):
        super().__init__()
        self.name = "failhook"
        self.unexpected = 0

    def init(self, ctx, options):
        pass

    def PreSpec(self, ctx):
        raise RuntimeError("model_price hook failed")

    def PreUnexpected(self, ctx):
        self.unexpected += 1



# main.kit.test.live.strict is true (the default is true): a live
# request that fails, or a live test missing an input it needs,
# fails the test.
# An account with no record for a test to read skips it either way.
LIVE_STRICT = True


class TestModelPriceEntity:

    def test_should_create_instance(self):
        testsdk = CodagSDK.test(None, None)
        ent = testsdk.ModelPrice(None)
        assert ent is not None

    def test_should_stream(self):
        # The entity stream(action, ...) method runs the op
        # pipeline and yields result items. With the streaming feature active
        # it yields the feature's incremental output; otherwise it falls back
        # to the materialised list so stream always yields.
        seed = {
            "entity": {
                "model_price": {
                    "s1": {"id": "s1"},
                    "s2": {"id": "s2"},
                    "s3": {"id": "s3"},
                }
            }
        }

        # Fallback: streaming inactive -> yields the materialised list items.
        base = CodagSDK.test(seed, None)
        seen = list(base.ModelPrice(None).stream("list", None, None))
        assert len(seen) == 3

        # Inbound: streaming active -> yields each item from the feature.
        from codag_sdk.config import shared_config
        cfg = shared_config()
        if isinstance(cfg.get("feature"), dict) and "streaming" in cfg["feature"]:
            sdk = CodagSDK.test(
                seed, runner.at_path({"feature": {"streaming": {"active": True}}}))
            got = []
            for item in sdk.ModelPrice(None).stream("list", None, None):
                if isinstance(item, list):
                    got.extend(item)
                else:
                    got.append(item)
            assert len(got) == 3

    def test_should_report_a_failed_stream(self):
        offline = {"net": {"offline": True}}
        with pytest.raises(Exception, match="offline"):
            list(CodagSDK.test(offline, None).ModelPrice(None).stream("list", None, None))

        quiet = {"ctrl": {"throw": False}}
        list(CodagSDK.test(offline, None).ModelPrice(None).stream("list", None, quiet))

        if "rbac" in (shared_config().get("feature") or {}):
            denied = CodagSDK.test(
                None, runner.at_path({"feature": {"rbac": {"active": True, "deny": True}}}))
            with pytest.raises(Exception) as err:
                list(denied.ModelPrice(None).stream("list", None, None))
            assert "rbac_denied" == getattr(err.value, "code", None)

    def test_should_leave_the_callers_ctrl(self):
        explain = {}
        ctrl = {"explain": explain}
        list(CodagSDK.test(None, None).ModelPrice(None).stream("list", None, {"ctrl": ctrl}))
        assert ["explain"] == list(ctrl.keys())
        assert explain is ctrl["explain"] and 0 < len(explain)

    def test_should_fire_pre_unexpected(self):
        hook = _FailHook()
        client = runner.extended_client({"feature": {"test": {"active": True}}, "extend": [hook]})
        with pytest.raises(Exception, match="hook failed"):
            client.ModelPrice(None).list(None, None)
        assert 0 < hook.unexpected

        fired = hook.unexpected
        assert client.ModelPrice(None).list(None, {"throw": False}) is None
        assert fired < hook.unexpected

    def test_should_validate_each_listed_record(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        opts = {"feature": {"validate": {"active": True, "request": False, "response": True}}}
        listed = CodagSDK.test({"entity": {"model_price": {"v1": {"as_of": "x", "cache_write_usd_per_mtok": 1, "cached_input_usd_per_mtok": 1, "input_usd_per_mtok": 1, "model_pattern": "x", "output_usd_per_mtok": 1, "provider": "x"}}}}, opts).ModelPrice(None).list(None, None)
        assert ["v1"] == [ent.data_get().get("id") for ent in listed]
        with pytest.raises(Exception) as err:
            CodagSDK.test({"entity": {"model_price": {"v1": {"as_of": 1, "cache_write_usd_per_mtok": 1, "cached_input_usd_per_mtok": 1, "input_usd_per_mtok": 1, "model_pattern": "x", "output_usd_per_mtok": 1, "provider": "x"}}}}, opts).ModelPrice(None).list(None, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_refuse_an_invalid_request(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        client = CodagSDK.test(
            None, runner.at_path({"feature": {"validate": {"active": True}}}))
        with pytest.raises(Exception) as err:
            client.ModelPrice(None).list({"as_of": 1}, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_run_basic_flow(self):
        setup = _model_price_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["list"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "model_price." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        client = setup["client"]

        # Bootstrap entity data from existing test data.
        model_price_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.model_price")))
        model_price_ref01_data = None
        if len(model_price_ref01_data_raw) > 0:
            model_price_ref01_data = helpers.to_map(model_price_ref01_data_raw[0][1])

        if setup["live"]:
            runner.live_pace()
        # LIST
        model_price_ref01_ent = client.ModelPrice(None)
        model_price_ref01_match = {}

        model_price_ref01_list_result = model_price_ref01_ent.list(model_price_ref01_match, None)
        assert isinstance(model_price_ref01_list_result, list)



def _model_price_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/model_price/ModelPriceTestData.json")
    with open(entity_data_file, "r", encoding="utf-8") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = CodagSDK.test(options, runner.at_path(extra))

    # Generate idmap via transform.
    idmap = vs.transform(
        ["model_price01", "model_price02", "model_price03"],
        {
            "`$PACK`": ["", {
                "`$KEY`": "`$COPY`",
                "`$VAL`": ["`$FORMAT`", "upper", "`$COPY`"],
            }],
        }
    )

    # Whether *_ENTID supplied the idmap, read before env_override consumes
    # it: without it, the ids a live flow binds are the fixture's synthetic ones.
    _entid_env_raw = os.environ.get(
        "CODAG_TEST_MODEL_PRICE_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "CODAG_TEST_MODEL_PRICE_ENTID": idmap,
        "CODAG_TEST_LIVE": "FALSE",
        "CODAG_TEST_EXPLAIN": "FALSE",
        "CODAG_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("CODAG_TEST_MODEL_PRICE_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)

    if env.get("CODAG_TEST_LIVE") == "TRUE":
        merged_opts = vs.merge([
            # FIRST, so the generated fields below win: sdk-test-control.json's
            # test.client.options adds to the live client, it does not
            # redirect it.
            runner.live_client_options(),
            {
                "apikey": env.get("CODAG_APIKEY"),
            },
            extra or {},
        ])
        client = CodagSDK(runner.at_path(helpers.to_map(merged_opts)))

    _live = env.get("CODAG_TEST_LIVE") == "TRUE"
    return {
        "client": client,
        "data": entity_data,
        "idmap": idmap_resolved,
        "env": env,
        "explain": env.get("CODAG_TEST_EXPLAIN") == "TRUE",
        "live": _live,
        "synthetic_only": _live and not _idmap_overridden,
        "now": int(time.time() * 1000),
    }
