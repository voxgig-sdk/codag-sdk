

import Path from 'node:path'
import * as Fs from 'node:fs'
import { createHash } from 'node:crypto'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { CodagSDK, BaseFeature, config, stdutil } from '../../..'

import {
  envOverride,
  fileContent,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'
import { atPath, extendedClient } from '../../utility/index'


loadEnvLocal(__dirname + '/../../../../.env.local')


describe('ActionEnvelopeEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
  afterEach(liveDelay('CODAG_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = CodagSDK.test()
    const ent = testsdk.ActionEnvelope()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = CodagSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.ActionEnvelope().create({"client_version":1,"id":"x","kind":"x","result":"x","tool":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.CODAG_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'action_envelope.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"action_id":{"a":true,"h":"Action Id","n":"action_id","r":true,"t":"`$STRING`","key$":"action_id","index$":0},"client_version":{"a":true,"h":"Client Version","n":"client_version","r":false,"t":"`$STRING`","key$":"client_version","index$":1},"content":{"a":true,"h":"Content","n":"content","r":false,"t":"`$STRING`","key$":"content","index$":2},"decision":{"a":true,"h":"Decision","n":"decision","r":true,"t":"`$STRING`","key$":"decision","index$":3},"harness":{"a":true,"h":"Harness","n":"harness","r":false,"t":"`$STRING`","key$":"harness","index$":4},"id":{"a":true,"h":"Id","n":"id","op":{"create":{"req":true,"type":"`$STRING`"}},"r":false,"t":"`$STRING`","key$":"id","index$":5},"intent":{"a":true,"h":"Intent","n":"intent","r":false,"t":"`$STRING`","key$":"intent","index$":6},"kind":{"a":true,"h":"Kind","n":"kind","r":true,"t":"`$STRING`","key$":"kind","index$":7},"model":{"a":true,"h":"Model","n":"model","r":false,"t":"`$STRING`","key$":"model","index$":8},"provider":{"a":true,"h":"Provider","n":"provider","r":false,"t":"`$STRING`","key$":"provider","index$":9},"reason":{"a":true,"h":"Reason","n":"reason","r":false,"t":"`$STRING`","key$":"reason","index$":10},"result":{"a":true,"h":"Result","n":"result","op":{"create":{"req":true,"type":"`$STRING`"}},"r":false,"t":"`$STRING`","key$":"result","index$":11},"retrieval_handle":{"a":true,"h":"Retrieval Handle","n":"retrieval_handle","r":false,"t":"`$STRING`","key$":"retrieval_handle","index$":12},"selectors":{"a":true,"h":"Selectors","n":"selectors","r":true,"t":"`$ARRAY`","key$":"selectors","index$":13},"session_id":{"a":true,"h":"Session Id","n":"session_id","r":false,"t":"`$STRING`","key$":"session_id","index$":14},"task":{"a":true,"h":"Task","n":"task","r":false,"t":"`$STRING`","key$":"task","index$":15},"tool":{"a":true,"h":"Tool","n":"tool","op":{"create":{"req":true,"type":"`$OBJECT`"}},"r":false,"t":"`$OBJECT`","key$":"tool","index$":16},"usage":{"a":true,"h":"Usage","n":"usage","r":true,"t":"`$OBJECT`","key$":"usage","index$":17}},"id":{"field":"id","name":"id"},"name":"action_envelope","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["client_version","harness","id","intent","kind","model","provider","result","retrieval_handle","session_id","task","tool"],"co":{"id":"POST /v1/actions/reduce","source":"openapi3","version":2},"cr":"required","g":{},"k":"http","m":"POST","o":"/v1/actions/reduce","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"actions"},{"lit":"reduce"}],"t":{"req":{"client_version":"`reqdata.client_version`","harness":"`reqdata.harness`","id":"`reqdata.id`","intent":"`reqdata.intent`","kind":"`reqdata.kind`","model":"`reqdata.model`","provider":"`reqdata.provider`","result":"`reqdata.result`","retrieval_handle":"`reqdata.retrieval_handle`","session_id":"`reqdata.session_id`","task":"`reqdata.task`","tool":"`reqdata.tool`"},"res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[],"area":"$.main.kit.area.actions"},"key$":"action_envelope","fact":{"desc":{"cell":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","code":"`One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.`","codecell":"`One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.`","flat":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","inline":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","label":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","link":"One%20tool%20call%20and%20its%20full%20output,%20sent%20to%20be%20reduced.%20The%20answer%20either%20carries%20the%20evidence%20an%20agent%20needs,%20with%20selectors%20that%20locate%20what%20was%20left%20out,%20or%20passes%20the%20output%20through%20unchanged,%20with%20a%20reason.","raw":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","text":"One tool call and its full output, sent to be reduced. The answer either carries the evidence an agent needs, with selectors that locate what was left out, or passes the output through unchanged, with a reason.","vendor":false}},"name__orig":"action_envelope","Name":"ActionEnvelope","name_":"action_envelope","name-":"action-envelope","NAME":"ACTION_ENVELOPE","index$":0}, {"active":true,"entity":"action_envelope","key$":"BasicActionEnvelopeFlow","kind":"basic","name":"BasicActionEnvelopeFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"action_envelope_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'ActionEnvelope', {"POST /v1/actions/reduce":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","required":["id","kind","tool","result"],"properties":{"id":{"type":"string","minLength":1,"maxLength":256,"key$":"id"},"session_id":{"type":"string","maxLength":256,"key$":"session_id"},"harness":{"type":"string","maxLength":128,"key$":"harness"},"provider":{"type":"string","maxLength":128,"key$":"provider"},"model":{"type":"string","maxLength":256,"key$":"model"},"kind":{"type":"string","enum":["unknown","log","test_build_lint","search","file_list","document_read","agent_handoff","query","verbatim"],"x-ref":"#/components/schemas/ActionKind","key$":"kind"},"tool":{"type":"object","required":["name"],"properties":{"id":{"type":"string","maxLength":256},"name":{"type":"string","minLength":1,"maxLength":512},"arguments":{}},"additionalProperties":false,"x-ref":"#/components/schemas/ToolCall","key$":"tool"},"result":{"type":"string","maxLength":33554432,"key$":"result"},"task":{"type":"string","maxLength":32768,"key$":"task"},"intent":{"type":"string","maxLength":8192,"key$":"intent"},"retrieval_handle":{"type":"string","maxLength":256,"key$":"retrieval_handle"},"client_version":{"type":"string","maxLength":128,"key$":"client_version"}},"additionalProperties":false,"x-ref":"#/components/schemas/ActionEnvelope"}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"action_envelope.create.0":"GET-only live run: needs POST /v1/actions/reduce"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const action_envelope_ref01_ent = client.ActionEnvelope()
    let action_envelope_ref01_data = setup.data.new.action_envelope['action_envelope_ref01']

    action_envelope_ref01_data = (await action_envelope_ref01_ent.create(action_envelope_ref01_data)).data()
    assert(null != action_envelope_ref01_data.id)


  })

  // <[SLOT:file]>
})



// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true

function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/action_envelope/ActionEnvelopeTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = CodagSDK.test(options, atPath(extra))
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['action_envelope01','action_envelope02','action_envelope03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'CODAG_TEST_ACTION_ENVELOPE_ENTID': idmap,
    'CODAG_TEST_LIVE': 'FALSE',
    'CODAG_TEST_EXPLAIN': 'FALSE',
    'CODAG_APIKEY': '',
  })

  idmap = env['CODAG_TEST_ACTION_ENVELOPE_ENTID']

  const live = 'TRUE' === env.CODAG_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['CODAG_TEST_ACTION_ENVELOPE_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new CodagSDK(atPath(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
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
    ])))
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
  }

  return setup
}
  
