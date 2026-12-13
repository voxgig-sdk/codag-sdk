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
(0, node_test_1.describe)('ModelPriceEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('CODAG_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.CodagSDK.test();
        const ent = testsdk.ModelPrice();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('model_price hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.CodagSDK.test(offline).ModelPrice().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.CodagSDK.test(offline).ModelPrice()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.CodagSDK.test(undefined, (0, index_1.atPath)({ feature: { rbac: { active: true, deny: true } } }));
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.ModelPrice().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.CodagSDK.test().ModelPrice().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = (0, index_1.extendedClient)({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.ModelPrice().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.ModelPrice().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.CodagSDK.test(undefined, (0, index_1.atPath)({ feature: { validate: { active: true } } }));
        await node_assert_1.default.rejects(client.ModelPrice().list({ "as_of": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.CODAG_TEST_LIVE;
        for (const op of ['list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'model_price.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "as_of": { "a": true, "h": "As Of", "n": "as_of", "r": true, "t": "`$STRING`", "key$": "as_of", "index$": 0 }, "cache_write_basis": { "a": true, "h": "Cache Write Basis", "n": "cache_write_basis", "r": false, "t": "`$STRING`", "key$": "cache_write_basis", "index$": 1 }, "cache_write_usd_per_mtok": { "a": true, "h": "Cache Write Usd Per Mtok", "n": "cache_write_usd_per_mtok", "r": true, "t": "`$NUMBER`", "key$": "cache_write_usd_per_mtok", "index$": 2 }, "cached_input_usd_per_mtok": { "a": true, "h": "Cached Input Usd Per Mtok", "n": "cached_input_usd_per_mtok", "r": true, "t": "`$NUMBER`", "key$": "cached_input_usd_per_mtok", "index$": 3 }, "input_usd_per_mtok": { "a": true, "h": "Input Usd Per Mtok", "n": "input_usd_per_mtok", "r": true, "t": "`$NUMBER`", "key$": "input_usd_per_mtok", "index$": 4 }, "model_pattern": { "a": true, "h": "Model Pattern", "n": "model_pattern", "r": true, "t": "`$STRING`", "key$": "model_pattern", "index$": 5 }, "output_usd_per_mtok": { "a": true, "h": "Output Usd Per Mtok", "n": "output_usd_per_mtok", "r": true, "t": "`$NUMBER`", "key$": "output_usd_per_mtok", "index$": 6 }, "price_valid_through": { "a": true, "fo": "date", "h": "Price Valid Through", "n": "price_valid_through", "r": false, "t": "`$STRING`", "key$": "price_valid_through", "index$": 7 }, "provider": { "a": true, "h": "Provider", "n": "provider", "r": true, "t": "`$STRING`", "key$": "provider", "index$": 8 }, "source_url": { "a": true, "fo": "uri", "h": "Source Url", "n": "source_url", "r": false, "t": "`$STRING`", "key$": "source_url", "index$": 9 } }, "name": "model_price", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/model-prices", "source": "openapi3", "version": 2 }, "cr": "required", "g": {}, "k": "http", "m": "GET", "o": "/v1/model-prices", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "model-prices" }], "t": { "req": "`reqdata`", "res": "`body.models`" }, "index$": 0 }], "key$": "list" } }, "relations": { "ancestors": [] }, "key$": "model_price", "fact": { "desc": { "cell": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "code": "`The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.`", "codecell": "`The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.`", "flat": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "inline": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "label": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "link": "The%20public%20model%20prices%20Codag's%20dollar%20estimates%20use,%20per%20provider%20and%20model%20pattern,%20in%20dollars%20per%20million%20tokens.", "raw": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "text": "The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.", "vendor": false } }, "name__orig": "model_price", "Name": "ModelPrice", "name_": "model_price", "name-": "model-price", "NAME": "MODEL_PRICE", "index$": 4 }, { "active": true, "entity": "model_price", "key$": "BasicModelPriceFlow", "kind": "basic", "name": "BasicModelPriceFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "model_price_ref01" } }], "index$": 0 }] }, 'ModelPrice', { "GET /v1/model-prices": { "protocol": "http", "parameters": [] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let model_price_ref01_data = Object.values(setup.data.existing.model_price)[0];
        // LIST
        const model_price_ref01_ent = client.ModelPrice();
        const model_price_ref01_match = {};
        const model_price_ref01_list = (await model_price_ref01_ent.list(model_price_ref01_match)).map((e) => e.data());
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/model_price/ModelPriceTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.CodagSDK.test(options, (0, index_1.atPath)(extra));
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['model_price01', 'model_price02', 'model_price03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'CODAG_TEST_MODEL_PRICE_ENTID': idmap,
        'CODAG_TEST_LIVE': 'FALSE',
        'CODAG_TEST_EXPLAIN': 'FALSE',
        'CODAG_APIKEY': '',
    });
    idmap = env['CODAG_TEST_MODEL_PRICE_ENTID'];
    const live = 'TRUE' === env.CODAG_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['CODAG_TEST_MODEL_PRICE_ENTID'];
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
//# sourceMappingURL=ModelPriceEntity.test.js.map