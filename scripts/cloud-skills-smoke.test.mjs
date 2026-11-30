import assert from 'node:assert/strict'
import test from 'node:test'

function clampPercent(value) {
  return Math.max(0, Math.min(100, value))
}

test('clamps values below zero to zero', () => {
  assert.equal(clampPercent(-5), 0)
})

test('preserves values within the range', () => {
  assert.equal(clampPercent(42), 42)
})

test('clamps values above 100 to 100', () => {
  assert.equal(clampPercent(105), 100)
})
