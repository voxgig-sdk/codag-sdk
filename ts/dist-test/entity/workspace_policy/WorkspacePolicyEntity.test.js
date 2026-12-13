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
(0, node_test_1.describe)('WorkspacePolicyEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('CODAG_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.CodagSDK.test();
        const ent = testsdk.WorkspacePolicy();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.CodagSDK.test(undefined, (0, index_1.atPath)({ feature: { validate: { active: true } } }));
        await node_assert_1.default.rejects(client.WorkspacePolicy().load({ "mode": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.CODAG_TEST_LIVE;
        for (const op of ['update', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'workspace_policy.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "enabled_actions": { "a": true, "h": "Enabled Actions", "n": "enabled_actions", "r": true, "t": "`$ARRAY`", "key$": "enabled_actions", "index$": 0 }, "mode": { "a": true, "h": "Mode", "n": "mode", "r": true, "t": "`$STRING`", "key$": "mode", "index$": 1 }, "pinned_client_version": { "a": true, "h": "Pinned Client Version", "n": "pinned_client_version", "r": false, "t": "`$STRING`", "key$": "pinned_client_version", "index$": 2 }, "required_metrics": { "a": true, "h": "Required Metrics", "n": "required_metrics", "r": true, "t": "`$BOOLEAN`", "key$": "required_metrics", "index$": 3 } }, "name": "workspace_policy", "op": { "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/workspace/policy", "source": "openapi3", "version": 2 }, "cr": "required", "g": {}, "k": "http", "m": "GET", "o": "/v1/workspace/policy", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "workspace" }, { "lit": "policy" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "update": { "input": "data", "name": "update", "points": [{ "a": true, "bf": ["enabled_actions", "mode", "pinned_client_version", "required_metrics"], "co": { "id": "PUT /v1/workspace/policy", "source": "openapi3", "version": 2 }, "cr": "required", "g": {}, "k": "http", "m": "PUT", "o": "/v1/workspace/policy", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "workspace" }, { "lit": "policy" }], "t": { "req": { "enabled_actions": "`reqdata.enabled_action`", "mode": "`reqdata.mode`", "pinned_client_version": "`reqdata.pinned_client_version`", "required_metrics": "`reqdata.required_metric`" }, "res": "`body`" }, "index$": 0 }], "key$": "update" } }, "relations": { "ancestors": [], "area": "$.main.kit.area.workspace" }, "key$": "workspace_policy", "fact": { "desc": { "cell": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "code": "`How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.`", "codecell": "`How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.`", "flat": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "inline": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "label": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "link": "How%20the%20workspace%20uses%20Codag:%20the%20mode,%20the%20action%20kinds%20it%20reduces,%20the%20metrics%20it%20requires%20and%20the%20client%20version%20it%20pins.%20Read%20it,%20or%20replace%20it.", "raw": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "text": "How the workspace uses Codag: the mode, the action kinds it reduces, the metrics it requires and the client version it pins. Read it, or replace it.", "vendor": false } }, "name__orig": "workspace_policy", "Name": "WorkspacePolicy", "name_": "workspace_policy", "name-": "workspace-policy", "NAME": "WORKSPACE_POLICY", "index$": 10 }, { "active": true, "entity": "workspace_policy", "key$": "BasicWorkspacePolicyFlow", "kind": "basic", "name": "BasicWorkspacePolicyFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "workspace_policy_ref01", "srcdatavar": "workspace_policy_ref01_data", "suffix": "_up0", "textfield": "mode" }, "m": {}, "o": "update", "s": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-workspace_policy_ref01" } }], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "workspace_policy_ref01", "srcdatavar": "workspace_policy_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-workspace_policy_ref01" } }], "index$": 1 }] }, 'WorkspacePolicy', { "GET /v1/workspace/policy": { "protocol": "http", "parameters": [] }, "PUT /v1/workspace/policy": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "required": ["mode", "enabled_actions", "required_metrics"], "properties": { "mode": { "type": "string", "enum": ["disabled", "audit", "optimize"], "key$": "mode" }, "enabled_actions": { "type": "array", "maxItems": 16, "items": { "type": "string", "enum": ["unknown", "log", "test_build_lint", "search", "file_list", "document_read", "agent_handoff", "query", "verbatim"], "x-ref": "#/components/schemas/ActionKind" }, "key$": "enabled_actions" }, "required_metrics": { "type": "boolean", "const": true, "key$": "required_metrics" }, "pinned_client_version": { "type": "string", "maxLength": 128, "key$": "pinned_client_version" } }, "additionalProperties": false, "x-ref": "#/components/schemas/WorkspacePolicy" } } } }, "parameters": [] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "workspace_policy.update.0": "GET-only live run: needs PUT /v1/workspace/policy" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let workspace_policy_ref01_data = Object.values(setup.data.existing.workspace_policy)[0];
        // UPDATE
        const workspace_policy_ref01_ent = client.WorkspacePolicy();
        const workspace_policy_ref01_data_up0 = {};
        const workspace_policy_ref01_markdef_up0 = { name: 'mode', value: 'Mark01-workspace_policy_ref01_' + setup.now };
        workspace_policy_ref01_data_up0[workspace_policy_ref01_markdef_up0.name] = workspace_policy_ref01_markdef_up0.value;
        const workspace_policy_ref01_resdata_up0 = (await workspace_policy_ref01_ent.update(workspace_policy_ref01_data_up0)).data();
        (0, node_assert_1.default)(null != workspace_policy_ref01_resdata_up0);
        (0, node_assert_1.default)(workspace_policy_ref01_resdata_up0[workspace_policy_ref01_markdef_up0.name] === workspace_policy_ref01_markdef_up0.value);
        // LOAD
        const workspace_policy_ref01_match_dt0 = {};
        const workspace_policy_ref01_data_dt0 = (await workspace_policy_ref01_ent.load(workspace_policy_ref01_match_dt0)).data();
        (0, node_assert_1.default)(null != workspace_policy_ref01_data_dt0);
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/workspace_policy/WorkspacePolicyTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.CodagSDK.test(options, (0, index_1.atPath)(extra));
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['workspace_policy01', 'workspace_policy02', 'workspace_policy03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'CODAG_TEST_WORKSPACE_POLICY_ENTID': idmap,
        'CODAG_TEST_LIVE': 'FALSE',
        'CODAG_TEST_EXPLAIN': 'FALSE',
        'CODAG_APIKEY': '',
    });
    idmap = env['CODAG_TEST_WORKSPACE_POLICY_ENTID'];
    const live = 'TRUE' === env.CODAG_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['CODAG_TEST_WORKSPACE_POLICY_ENTID'];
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
//# sourceMappingURL=WorkspacePolicyEntity.test.js.map