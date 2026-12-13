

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


describe('BreakdownEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
  afterEach(liveDelay('CODAG_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = CodagSDK.test()
    const ent = testsdk.Breakdown()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = CodagSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.Breakdown().load({"days":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.CODAG_TEST_LIVE
    for (const op of ['load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'breakdown.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{},"name":"breakdown","op":{"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/usage/breakdown","source":"openapi3","version":2},"cr":"required","g":{"query":[{"a":true,"ex":30,"explode":true,"k":"query","n":"days","or":"days","r":false,"style":"form","t":"`$INTEGER`","index$":0},{"a":true,"ex":"action","explode":true,"k":"query","n":"dimension","or":"dimension","r":false,"style":"form","t":"`$STRING`","index$":1}]},"k":"http","m":"GET","o":"/v1/usage/breakdown","q":{},"r":{"query":{"days":"days"}},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"usage"},{"lit":"breakdown"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[],"area":"$.main.kit.area.usage"},"key$":"breakdown","fact":{"desc":{"cell":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","code":"`Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.`","codecell":"`Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.`","flat":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","inline":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","label":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","link":"Usage%20and%20estimated%20savings%20over%20a%20window%20of%20days,%20grouped%20by%20action%20kind,%20provider,%20model,%20harness%20or%20member.","raw":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","text":"Usage and estimated savings over a window of days, grouped by action kind, provider, model, harness or member.","vendor":false}},"name__orig":"breakdown","Name":"Breakdown","name_":"breakdown","name-":"breakdown","NAME":"BREAKDOWN","index$":1}, {"active":true,"entity":"breakdown","key$":"BasicBreakdownFlow","kind":"basic","name":"BasicBreakdownFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"breakdown_ref01","srcdatavar":"breakdown_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-breakdown_ref01"}}],"index$":0}]}, 'Breakdown', {"GET /v1/usage/breakdown":{"protocol":"http","parameters":[{"name":"days","in":"query","schema":{"type":"integer","minimum":1,"maximum":90,"default":30},"x-ref":"#/components/parameters/Days","index$":0},{"name":"dimension","in":"query","schema":{"type":"string","enum":["action","provider","model","harness","member"],"default":"action"},"index$":1}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let breakdown_ref01_data = Object.values(setup.data.existing.breakdown)[0] as any

    // LOAD
    const breakdown_ref01_ent = client.Breakdown()
    const breakdown_ref01_match_dt0: any = {}
    const breakdown_ref01_data_dt0 = (await breakdown_ref01_ent.load(breakdown_ref01_match_dt0)).data()
    assert(null != breakdown_ref01_data_dt0)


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
      '../../../../.sdk/test/entity/breakdown/BreakdownTestData.json')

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
    ['breakdown01','breakdown02','breakdown03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'CODAG_TEST_BREAKDOWN_ENTID': idmap,
    'CODAG_TEST_LIVE': 'FALSE',
    'CODAG_TEST_EXPLAIN': 'FALSE',
    'CODAG_APIKEY': '',
  })

  idmap = env['CODAG_TEST_BREAKDOWN_ENTID']

  const live = 'TRUE' === env.CODAG_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['CODAG_TEST_BREAKDOWN_ENTID']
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
  
