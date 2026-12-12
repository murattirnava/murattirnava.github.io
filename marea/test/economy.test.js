import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'

test('opening: 36 rooms, a safe cash balance, lower demand at a high rate', () => {
  const s = E.fresh()
  assert.equal(E.capacity(s), 36)
  assert.equal(E.quote(s).count, 28)
  assert.equal(E.quote(s).profit, 85829)
  const q = E.quote(s)
  s.rates[0] *= 1.5
  assert.ok(E.quote(s).count < q.count)
  assert.deepEqual(E.quote(s), E.forecast(s)[0])
})
test('advances are booked once, earned in equal parts and released', () => {
  const s = E.fresh(),
    start = s.cash
  assert.ok(E.counter(s, 0))
  const offer = E.offers(s)[0]
  assert.ok(E.sign(s, 0))
  assert.equal(E.sign(s, 0), false)
  assert.equal(s.cash, start + offer.advance)
  let paid = 0,
    offset = 0
  for (let i = 0; i < offer.n; i++) {
    const q = E.quote(s)
    assert.equal(q.guaranteed, offer.q)
    paid += q.deal
    offset += q.offset
    assert.equal(q.profit - q.flow, q.offset)
    E.advance(s)
  }
  assert.equal(offset, offer.advance)
  assert.equal(paid, offer.amount)
  assert.equal(E.free(s), 22)
  assert.equal(E.quote(s).offset, 0)
})
test('counter-offers have a limit and inventory cannot be overbooked', () => {
  const s = E.fresh()
  assert.ok(E.sign(s, 0))
  assert.ok(E.sign(s, 1))
  assert.equal(E.sign(s, 2), false)
  assert.equal(E.free(s), 7)
  for (let i = 0; i < 6; i++) E.counter(s, 2)
  assert.equal(s.closed.includes(2), true)
  assert.ok(E.quote(s).count <= E.capacity(s))
})
test('loan and daily report reconcile principal, interest and ledger', () => {
  const s = E.fresh()
  let balance = s.cash,
    interest = 0
  assert.ok(E.borrow(s))
  assert.ok(!E.borrow(s))
  for (let i = 0; i < 60; i++) {
    const r = E.advance(s)
    interest += r.q.installment - 25000
    assert.equal(r.flow, s.cash - balance)
    assert.equal(r.q.profit - r.q.flow, 25000)
    balance = s.cash
  }
  assert.equal(s.debt, 0)
  assert.equal(interest, 180000)
  assert.equal(E.quote(s).installment, 0)
  assert.ok(E.borrow(s))
})
test('a choice or milestone cannot be collected twice', () => {
  const s = E.fresh()
  E.choose(s, 1)
  E.reward(s)
  const balance = s.cash
  E.choose(s, 2)
  E.reward(s)
  assert.equal(s.cash, balance)
  assert.equal(s.decision, 1)
})
test('purchases, transfers and caps', () => {
  const s = E.fresh()
  assert.ok(E.purchase(s, 'build', 0))
  s.cash = 1e9
  for (let i = 0; i < 3; i++) assert.equal(E.purchase(s, 'build', 0), '')
  assert.equal(E.capacity(s), 66)
  assert.ok(E.purchase(s, 'build', 0))
  for (let j = 0; j < 6; j++) E.advance(s)
  const id = Number(Object.keys(s.owners)[0])
  assert.equal(E.packagePrice(s, id), Math.round(E.properties[id].price * 1.35))
  assert.equal(E.purchase(s, 'buy', id), '')
  assert.ok(E.purchase(s, 'buy', id))
  assert.equal(s.owners[id], undefined)
  assert.equal(E.standings(s).find((o) => o.name === 'Marea').count, 2)
})
test('three simulated years, repeatable outcomes, portable saves and bounded logs', () => {
  const s = E.fresh()
  s.auto = true
  assert.equal(E.delegate(s, 30), null)
  for (let j = 0; j < 3; j++) E.advance(s)
  const copy = structuredClone(s)
  assert.deepEqual(E.delegate(s, 7), E.delegate(copy, 7))
  for (let j = 0; j < 37; j++) {
    if (j % 4 === 0) E.sign(s, 0)
    const before = s.cash
    const r = E.delegate(s, 30, j % 3)
    assert.equal(r.net, s.cash - before)
    assert.equal(r.count, 30)
    assert.ok(E.validSave(JSON.parse(JSON.stringify(s))))
    assert.ok(s.history.length <= 365 && s.notes.length <= 40)
    assert.ok(s.rating >= 4 && s.rating <= 10)
    assert.ok(s.history.every((h) => h.occ >= 0 && h.occ <= 1))
  }
  assert.ok(s.day > 1095)
})
test('invalid save files are rejected and insolvency stops closing', () => {
  const s = E.fresh()
  assert.equal(E.validSave({ ...s, day: -1 }), false)
  assert.equal(E.validSave({ ...s, notes: [[1, '<div>']] }), false)
  assert.equal(E.validSave({ ...s, contracts: [{}] }), false)
  s.cash = -2e6
  E.advance(s)
  assert.ok(s.over)
  assert.equal(E.advance(s), undefined)
})
