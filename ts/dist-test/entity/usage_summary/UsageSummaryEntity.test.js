"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
const index_1 = require("../../utility/index");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../../.env.local');
(0, node_test_1.describe)('UsageSummaryEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('CODAG_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.CodagSDK.test();
        const ent = testsdk.UsageSummary();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.CodagSDK.test(undefined, (0, index_1.atPath)({ feature: { validate: { active: true } } }));
        await node_assert_1.default.rejects(client.UsageSummary().load({ "avoided_tokens": "x" }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.CODAG_TEST_LIVE;
        for (const op of ['load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'usage_summary.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "avoided_tokens": { "a": true, "h": "Avoided Tokens", "n": "avoided_tokens", "r": true, "t": "`$INTEGER`", "key$": "avoided_tokens", "index$": 0 }, "by_action": { "a": true, "h": "By Action", "n": "by_action", "r": true, "t": "`$OBJECT`", "key$": "by_action", "index$": 1 }, "bytes_included": { "a": true, "h": "Bytes Included", "n": "bytes_included", "r": true, "t": "`$INTEGER`", "key$": "bytes_included", "index$": 2 }, "bytes_used": { "a": true, "h": "Bytes Used", "n": "bytes_used", "r": true, "t": "`$INTEGER`", "key$": "bytes_used", "index$": 3 }, "equivalent_savings_microusd": { "a": true, "h": "Equivalent Savings Microusd", "n": "equivalent_savings_microusd", "r": true, "t": "`$OBJECT`", "key$": "equivalent_savings_microusd", "index$": 4 }, "estimated_provider_spend_microusd": { "a": true, "h": "Estimated Provider Spend Microusd", "n": "estimated_provider_spend_microusd", "r": true, "t": "`$INTEGER`", "key$": "estimated_provider_spend_microusd", "index$": 5 }, "estimated_saved_microusd": { "a": true, "h": "Estimated Saved Microusd", "n": "estimated_saved_microusd", "r": true, "t": "`$INTEGER`", "key$": "estimated_saved_microusd", "index$": 6 }, "observed_tokens": { "a": true, "h": "Observed Tokens", "n": "observed_tokens", "r": true, "t": "`$INTEGER`", "key$": "observed_tokens", "index$": 7 }, "period_end": { "a": true, "fo": "date-time", "h": "Period End", "n": "period_end", "r": true, "t": "`$STRING`", "key$": "period_end", "index$": 8 }, "period_start": { "a": true, "fo": "date-time", "h": "Period Start", "n": "period_start", "r": true, "t": "`$STRING`", "key$": "period_start", "index$": 9 }, "plan_tier": { "a": true, "h": "Plan Tier", "n": "plan_tier", "r": true, "t": "`$STRING`", "key$": "plan_tier", "index$": 10 } }, "name": "usage_summary", "op": { "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/usage/summary", "source": "openapi3", "version": 2 }, "cr": "required", "g": {}, "k": "http", "m": "GET", "o": "/v1/usage/summary", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "usage" }, { "lit": "summary" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" } }, "relations": { "ancestors": [], "area": "$.main.kit.area.usage" }, "key$": "usage_summary", "fact": { "desc": { "cell": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "code": "`Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.`", "codecell": "`Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.`", "flat": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "inline": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "label": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "link": "Usage%20and%20estimated%20savings%20for%20the%20current%20billing%20period:%20bytes%20against%20the%20plan,%20tokens%20observed%20and%20avoided,%20estimated%20spend%20and%20savings,%20by%20action%20kind.", "raw": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "text": "Usage and estimated savings for the current billing period: bytes against the plan, tokens observed and avoided, estimated spend and savings, by action kind.", "vendor": false } }, "name__orig": "usage_summary", "Name": "UsageSummary", "name_": "usage_summary", "name-": "usage-summary", "NAME": "USAGE_SUMMARY", "index$": 9 }, { "active": true, "entity": "usage_summary", "key$": "BasicUsageSummaryFlow", "kind": "basic", "name": "BasicUsageSummaryFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "usage_summary_ref01", "srcdatavar": "usage_summary_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-usage_summary_ref01" } }], "index$": 0 }] }, 'UsageSummary', { "GET /v1/usage/summary": { "protocol": "http", "parameters": [] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let usage_summary_ref01_data = Object.values(setup.data.existing.usage_summary)[0];
        // LOAD
        const usage_summary_ref01_ent = client.UsageSummary();
        const usage_summary_ref01_match_dt0 = {};
        const usage_summary_ref01_data_dt0 = (await usage_summary_ref01_ent.load(usage_summary_ref01_match_dt0)).data();
        (0, node_assert_1.default)(null != usage_summary_ref01_data_dt0);
    });
    // <[SLOT:file]>
});
// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true;
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/usage_summary/UsageSummaryTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.CodagSDK.test(options, (0, index_1.atPath)(extra));
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['usage_summary01', 'usage_summary02', 'usage_summary03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'CODAG_TEST_USAGE_SUMMARY_ENTID': idmap,
        'CODAG_TEST_LIVE': 'FALSE',
        'CODAG_TEST_EXPLAIN': 'FALSE',
        'CODAG_APIKEY': '',
    });
    idmap = env['CODAG_TEST_USAGE_SUMMARY_ENTID'];
    const live = 'TRUE' === env.CODAG_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['CODAG_TEST_USAGE_SUMMARY_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.CodagSDK((0, index_1.atPath)(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {
                apikey: env.CODAG_APIKEY,
            },
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ])));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.CODAG_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=UsageSummaryEntity.test.js.map