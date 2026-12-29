// node --test test/ after tsc: parsing the /number winner count
const test = require('node:test')
const assert = require('node:assert')
const {
  parseWinnersNumber,
  winnersNumberFromCommand,
} = require('../dist/helpers/winnersNumber')

test('accepts plain positive integers', () => {
  assert.strictEqual(parseWinnersNumber('1'), 1)
  assert.strictEqual(parseWinnersNumber('12'), 12)
  assert.strictEqual(parseWinnersNumber('9999999'), 9999999)
})

test('rejects values that are not a winner count', () => {
  for (const value of [
    undefined,
    '',
    'abc',
    '2.5',
    '1e3',
    '0x10',
    '-5',
    '0',
    '10000000',
    ' 3',
    '3 ',
  ]) {
    assert.strictEqual(parseWinnersNumber(value), undefined, value)
  }
})

test('reads the value from the command, with or without bot mention', () => {
  assert.strictEqual(winnersNumberFromCommand('/number 3'), 3)
  assert.strictEqual(winnersNumberFromCommand('/number@randymbot 3'), 3)
  assert.strictEqual(winnersNumberFromCommand('/number'), undefined)
  assert.strictEqual(winnersNumberFromCommand('/number 2.5'), undefined)
})
