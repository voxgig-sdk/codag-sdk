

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


describe('ReliabilityEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
  afterEach(liveDelay('CODAG_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = CodagSDK.test()
    const ent = testsdk.Reliability()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = CodagSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.Reliability().load({"days":"x"} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.CODAG_TEST_LIVE
    for (const op of ['load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'reliability.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{},"name":"reliability","op":{"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/usage/reliability","source":"openapi3","version":2},"cr":"required","g":{"query":[{"a":true,"ex":30,"explode":true,"k":"query","n":"days","or":"days","r":false,"style":"form","t":"`$INTEGER`","index$":0}]},"k":"http","m":"GET","o":"/v1/usage/reliability","q":{},"r":{"query":{"days":"days"}},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"usage"},{"lit":"reliability"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[],"area":"$.main.kit.area.usage"},"key$":"reliability","fact":{"desc":{"cell":"How reductions ran over a window of days, failures that fell back to the original output included.","code":"`How reductions ran over a window of days, failures that fell back to the original output included.`","codecell":"`How reductions ran over a window of days, failures that fell back to the original output included.`","flat":"How reductions ran over a window of days, failures that fell back to the original output included.","inline":"How reductions ran over a window of days, failures that fell back to the original output included.","label":"How reductions ran over a window of days, failures that fell back to the original output included.","link":"How%20reductions%20ran%20over%20a%20window%20of%20days,%20failures%20that%20fell%20back%20to%20the%20original%20output%20included.","raw":"How reductions ran over a window of days, failures that fell back to the original output included.","text":"How reductions ran over a window of days, failures that fell back to the original output included.","vendor":false}},"name__orig":"reliability","Name":"Reliability","name_":"reliability","name-":"reliability","NAME":"RELIABILITY","index$":5}, {"active":true,"entity":"reliability","key$":"BasicReliabilityFlow","kind":"basic","name":"BasicReliabilityFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"reliability_ref01","srcdatavar":"reliability_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-reliability_ref01"}}],"index$":0}]}, 'Reliability', {"GET /v1/usage/reliability":{"protocol":"http","parameters":[{"name":"days","in":"query","schema":{"type":"integer","minimum":1,"maximum":90,"default":30},"x-ref":"#/components/parameters/Days","index$":0}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let reliability_ref01_data = Object.values(setup.data.existing.reliability)[0] as any

    // LOAD
    const reliability_ref01_ent = client.Reliability()
    const reliability_ref01_match_dt0: any = {}
    const reliability_ref01_data_dt0 = (await reliability_ref01_ent.load(reliability_ref01_match_dt0)).data()
    assert(null != reliability_ref01_data_dt0)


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
      '../../../../.sdk/test/entity/reliability/ReliabilityTestData.json')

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
    ['reliability01','reliability02','reliability03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'CODAG_TEST_RELIABILITY_ENTID': idmap,
    'CODAG_TEST_LIVE': 'FALSE',
    'CODAG_TEST_EXPLAIN': 'FALSE',
    'CODAG_APIKEY': '',
  })

  idmap = env['CODAG_TEST_RELIABILITY_ENTID']

  const live = 'TRUE' === env.CODAG_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['CODAG_TEST_RELIABILITY_ENTID']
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
  
