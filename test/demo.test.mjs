import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { destination, genererDemo } from '../scripts/generer-demo.mjs'

test('la démo publiée correspond aux sources, octet pour octet', () => {
  const reference = readFileSync(destination)
  assert.ok(reference.equals(Buffer.from(genererDemo())), 'Relancer node scripts/generer-demo.mjs')
})
