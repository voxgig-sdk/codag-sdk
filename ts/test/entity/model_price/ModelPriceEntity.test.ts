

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


describe('ModelPriceEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
  afterEach(liveDelay('CODAG_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = CodagSDK.test()
    const ent = testsdk.ModelPrice()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('model_price hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of CodagSDK.test(offline).ModelPrice().stream('list')) { }
    }, /offline/)

    for await (const _item of CodagSDK.test(offline).ModelPrice()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = CodagSDK.test(undefined, atPath({ feature: { rbac: { active: true, deny: true } } }))
      await assert.rejects(async () => {
        for await (const _item of denied.ModelPrice().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of CodagSDK.test().ModelPrice().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = extendedClient({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.ModelPrice().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.ModelPrice().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = CodagSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.ModelPrice().list({"as_of":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.CODAG_TEST_LIVE
    for (const op of ['list']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'model_price.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"as_of":{"a":true,"h":"As Of","n":"as_of","r":true,"t":"`$STRING`","key$":"as_of","index$":0},"cache_write_basis":{"a":true,"h":"Cache Write Basis","n":"cache_write_basis","r":false,"t":"`$STRING`","key$":"cache_write_basis","index$":1},"cache_write_usd_per_mtok":{"a":true,"h":"Cache Write Usd Per Mtok","n":"cache_write_usd_per_mtok","r":true,"t":"`$NUMBER`","key$":"cache_write_usd_per_mtok","index$":2},"cached_input_usd_per_mtok":{"a":true,"h":"Cached Input Usd Per Mtok","n":"cached_input_usd_per_mtok","r":true,"t":"`$NUMBER`","key$":"cached_input_usd_per_mtok","index$":3},"input_usd_per_mtok":{"a":true,"h":"Input Usd Per Mtok","n":"input_usd_per_mtok","r":true,"t":"`$NUMBER`","key$":"input_usd_per_mtok","index$":4},"model_pattern":{"a":true,"h":"Model Pattern","n":"model_pattern","r":true,"t":"`$STRING`","key$":"model_pattern","index$":5},"output_usd_per_mtok":{"a":true,"h":"Output Usd Per Mtok","n":"output_usd_per_mtok","r":true,"t":"`$NUMBER`","key$":"output_usd_per_mtok","index$":6},"price_valid_through":{"a":true,"fo":"date","h":"Price Valid Through","n":"price_valid_through","r":false,"t":"`$STRING`","key$":"price_valid_through","index$":7},"provider":{"a":true,"h":"Provider","n":"provider","r":true,"t":"`$STRING`","key$":"provider","index$":8},"source_url":{"a":true,"fo":"uri","h":"Source Url","n":"source_url","r":false,"t":"`$STRING`","key$":"source_url","index$":9}},"name":"model_price","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/model-prices","source":"openapi3","version":2},"cr":"required","g":{},"k":"http","m":"GET","o":"/v1/model-prices","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"model-prices"}],"t":{"req":"`reqdata`","res":"`body.models`"},"index$":0}],"key$":"list"}},"relations":{"ancestors":[]},"key$":"model_price","fact":{"desc":{"cell":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","code":"`The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.`","codecell":"`The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.`","flat":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","inline":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","label":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","link":"The%20public%20model%20prices%20Codag's%20dollar%20estimates%20use,%20per%20provider%20and%20model%20pattern,%20in%20dollars%20per%20million%20tokens.","raw":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","text":"The public model prices Codag's dollar estimates use, per provider and model pattern, in dollars per million tokens.","vendor":false}},"name__orig":"model_price","Name":"ModelPrice","name_":"model_price","name-":"model-price","NAME":"MODEL_PRICE","index$":4}, {"active":true,"entity":"model_price","key$":"BasicModelPriceFlow","kind":"basic","name":"BasicModelPriceFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"model_price_ref01"}}],"index$":0}]}, 'ModelPrice', {"GET /v1/model-prices":{"protocol":"http","parameters":[]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let model_price_ref01_data = Object.values(setup.data.existing.model_price)[0] as any

    // LIST
    const model_price_ref01_ent = client.ModelPrice()
    const model_price_ref01_match: any = {}

    const model_price_ref01_list = (await model_price_ref01_ent.list(model_price_ref01_match)).map((e: any) => e.data())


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
      '../../../../.sdk/test/entity/model_price/ModelPriceTestData.json')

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
    ['model_price01','model_price02','model_price03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'CODAG_TEST_MODEL_PRICE_ENTID': idmap,
    'CODAG_TEST_LIVE': 'FALSE',
    'CODAG_TEST_EXPLAIN': 'FALSE',
    'CODAG_APIKEY': '',
  })

  idmap = env['CODAG_TEST_MODEL_PRICE_ENTID']

  const live = 'TRUE' === env.CODAG_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['CODAG_TEST_MODEL_PRICE_ENTID']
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
  
