
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { CodagSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = CodagSDK.test()
    equal(testsdk instanceof CodagSDK, true,
      'CodagSDK.test() must return a client synchronously')
  })

})
