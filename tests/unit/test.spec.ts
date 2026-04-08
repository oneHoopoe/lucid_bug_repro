import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'
import Test from '#models/test'

test.group('Test', (group) => {
  group.each.setup(() => testUtils.db().wrapInGlobalTransaction())
    
  test('example test', async ({ assert }) => {
      const test = new Test()
      test.id1Test = "test"
      test.save()
  })
})