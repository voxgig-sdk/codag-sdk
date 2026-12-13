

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


describe('MetricsBatchEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when CODAG_TEST_LIVE=TRUE.
  afterEach(liveDelay('CODAG_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = CodagSDK.test()
    const ent = testsdk.MetricsBatch()
    assert(null != ent)
  })




  test('basic', async (t) => {

    const live = 'TRUE' === process.env.CODAG_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'metrics_batch.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"accepted":{"a":true,"h":"Accepted","n":"accepted","r":true,"t":"`$INTEGER`","key$":"accepted","index$":0},"events":{"a":true,"h":"Events","n":"events","op":{"create":{"req":true,"type":"`$ARRAY`"}},"r":false,"t":"`$ARRAY`","key$":"events","index$":1}},"name":"metrics_batch","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["events"],"co":{"id":"POST /v1/metrics/batch","source":"openapi3","version":2},"cr":"required","g":{},"k":"http","m":"POST","o":"/v1/metrics/batch","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"metrics"},{"lit":"batch"}],"t":{"req":{"events":"`reqdata.event`"},"res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[],"area":"$.main.kit.area.metrics"},"key$":"metrics_batch","fact":{"desc":{"cell":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","code":"`Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.`","codecell":"`Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.`","flat":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","inline":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","label":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","link":"Contentless%20accounting%20events%20for%20actions,%20up%20to%20a%20thousand%20at%20a%20time:%20sizes,%20decisions,%20token%20counts%20and%20timings,%20never%20the%20content.","raw":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","text":"Contentless accounting events for actions, up to a thousand at a time: sizes, decisions, token counts and timings, never the content.","vendor":false}},"name__orig":"metrics_batch","Name":"MetricsBatch","name_":"metrics_batch","name-":"metrics-batch","NAME":"METRICS_BATCH","index$":3}, {"active":true,"entity":"metrics_batch","key$":"BasicMetricsBatchFlow","kind":"basic","name":"BasicMetricsBatchFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"metrics_batch_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'MetricsBatch', {"POST /v1/metrics/batch":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","required":["events"],"properties":{"events":{"type":"array","minItems":1,"maxItems":1000,"items":{"type":"object","description":"Contentless event: prompt, command, path, filename, task, arguments, and result fields are forbidden.","required":["id","occurred_at","action_kind","decision"],"properties":{"id":{"type":"string","minLength":1,"maxLength":128,"pattern":"^[A-Za-z0-9_.:@+~-]*$"},"occurred_at":{"type":"string","format":"date-time"},"session_id":{"type":"string","maxLength":256,"pattern":"^[A-Za-z0-9_.:@+~-]*$"},"install_id":{"type":"string","maxLength":256,"pattern":"^[A-Za-z0-9_.:@+~-]*$"},"harness":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9_.:+-]*$"},"provider":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9_.:+-]*$"},"model":{"type":"string","maxLength":256,"pattern":"^[A-Za-z0-9_.:+-]*$"},"action_kind":{"type":"string","enum":[],"x-ref":"#/components/schemas/ActionKind"},"decision":{"type":"string","minLength":1,"maxLength":64,"pattern":"^[A-Za-z0-9_.:+-]*$"},"reason":{"type":"string","maxLength":256,"pattern":"^[A-Za-z0-9_.:+-]*$"},"original_bytes":{"type":"integer","minimum":0},"replacement_bytes":{"type":"integer","minimum":0},"provider_input_tokens":{"type":"integer","minimum":0},"provider_output_tokens":{"type":"integer","minimum":0},"provider_cache_read_tokens":{"type":"integer","minimum":0},"provider_cache_write_tokens":{"type":"integer","minimum":0},"estimated_cost_microusd":{"type":"integer","minimum":0},"reducer_cost_microusd":{"type":"integer","minimum":0},"elapsed_ms":{"type":"integer","minimum":0},"turn_count":{"type":"integer","minimum":0},"retry_count":{"type":"integer","minimum":0},"reread_count":{"type":"integer","minimum":0},"retrieval_count":{"type":"integer","minimum":0},"client_version":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9_.:+-]*$"}},"additionalProperties":false,"x-ref":"#/components/schemas/MetricEvent"},"key$":"events"}},"additionalProperties":false,"x-ref":"#/components/schemas/MetricsBatch"}}}},"parameters":[]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"metrics_batch.create.0":"GET-only live run: needs POST /v1/metrics/batch"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const metrics_batch_ref01_ent = client.MetricsBatch()
    let metrics_batch_ref01_data = setup.data.new.metrics_batch['metrics_batch_ref01']

    metrics_batch_ref01_data = (await metrics_batch_ref01_ent.create(metrics_batch_ref01_data)).data()
    assert(null != metrics_batch_ref01_data)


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
      '../../../../.sdk/test/entity/metrics_batch/MetricsBatchTestData.json')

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
    ['metrics_batch01','metrics_batch02','metrics_batch03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'CODAG_TEST_METRICS_BATCH_ENTID': idmap,
    'CODAG_TEST_LIVE': 'FALSE',
    'CODAG_TEST_EXPLAIN': 'FALSE',
    'CODAG_APIKEY': '',
  })

  idmap = env['CODAG_TEST_METRICS_BATCH_ENTID']

  const live = 'TRUE' === env.CODAG_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['CODAG_TEST_METRICS_BATCH_ENTID']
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
  
