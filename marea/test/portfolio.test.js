import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import * as E from '../src/engine.js'
import { facade, atlas } from '../src/collection.js'

test('40 properties each have an individual photograph and a priced operating plan', () => {
  const s = E.fresh(),
    views = new Set()
  for (const { id, rooms } of E.properties) {
    const before = JSON.stringify(s)
    assert.ok(existsSync(new URL('../' + atlas(id), import.meta.url)))
    views.add(facade(id))
    const q = E.branchQuote(s, id)
    assert.ok(q.sold >= 0 && q.sold <= rooms && q.roomRevenue === q.sold * q.rate)
    assert.equal(q.profit, q.roomRevenue + q.extra + q.tours - q.costs)
    assert.equal(before, JSON.stringify(s))
  }
  assert.equal(views.size, 40)
})
test('legacy saves keep all owned hotels. Pricing, events and capital expenditure stay local', () => {
  const s = E.fresh()
  s.owned = [1, 35]
  s.cash = 90000000
  assert.equal(E.current(s), -1)
  assert.equal(E.validSave(s), true)
  const other = E.branchQuote(s, 35),
    base = E.branchQuote(s, 1)
  s.selected = 1
  assert.equal(E.manage(s, 1, 'price', 1), '')
  assert.equal(E.branchQuote(s, 1).rate, base.rate + 250)
  for (const cmd of [
    ['service', 2],
    ['project', 0],
    ['project', 1],
    ['project', 2],
    ['experience', 0],
  ])
    assert.equal(E.manage(s, 1, ...cmd), '')
  assert.ok(E.branchQuote(s, 1).tours > 0)
  assert.deepEqual(E.branchQuote(s, 35), other)
  assert.equal(E.validSave(s), true)
  const old = JSON.parse(JSON.stringify(s))
  old.selected = 34
  assert.equal(E.validSave(old), false)
  old.selected = 1
  old.portfolio[1].projects[1] = 4
  assert.equal(E.validSave(old), false)
  const mainRating = s.rating
  const before = s.cash
  const event = E.invitation(s, 'spa')
  assert.ok(E.host(s, 'spa', 0))
  assert.equal(E.host(s, 'spa', 1), false)
  assert.equal(s.cash, before + event.choices[0][1])
  assert.equal(mainRating, s.rating)
  assert.equal(E.invitation(s, 'spa').done, true)
  assert.equal(E.validSave(s), true)
  s.selected = 35
  assert.equal(E.invitation(s, 'spa').done, false)
  assert.ok(E.host(s, 'salon', 1))
  E.advance(s)
  assert.equal(E.invitation(s, 'salon').done, false)
  assert.equal(E.validSave(s), true)
})
test('automatic handover and reconciliation across all properties over 30 nights', () => {
  const s = E.fresh()
  assert.ok(E.purchase(s, 'buy', 39))
  assert.equal(E.current(s), -1)
  s.cash = 2000000000
  for (let i = 0; i < 40; i++) {
    const initial = s.cash,
      price = E.packagePrice(s, i)
    assert.equal(E.purchase(s, 'buy', i), '')
    assert.equal(E.current(s), i)
    assert.equal(s.cash, initial - price)
    assert.ok(E.purchase(s, 'buy', i))
    assert.equal(s.cash, initial - price)
  }
  assert.equal(s.owned.length, 40)
  let expected = 0
  for (let day = 0; day < 30; day++) {
    E.choose(s, 2)
    const totals = s.owned.reduce((v, i) => v + E.branchQuote(s, i).profit, 0)
    expected += totals
    const q = E.quote(s)
    assert.equal(q.branch, totals)
    const dayResult = E.advance(s)
    assert.equal(dayResult.q.branch, totals)
    assert.equal(
      s.owned.reduce((v, i) => v + E.branchState(s, i).earned, 0),
      expected,
    )
    assert.ok(E.validSave(JSON.parse(JSON.stringify(s))))
  }
})
test('suite upgrades have a one-day cooldown per hotel, with a separate group ledger', () => {
  const s = E.fresh()
  s.cash = 90000000
  E.purchase(s, 'buy', 23)
  const start = s.cash,
    mainRating = s.rating
  const [label, income] = E.invitation(s, 'exclusive').choices[0]
  assert.ok(E.host(s, 'exclusive', 0))
  assert.equal(E.host(s, 'exclusive', 0), false)
  assert.equal(s.cash, start + income)
  assert.equal(s.rating, mainRating)
  assert.ok(s.ledger.at(-1)[0].includes(label))
  s.selected = -1
  assert.equal(E.invitation(s, 'exclusive').done, false)
  assert.ok(E.host(s, 'exclusive', 1))
  assert.equal(s.cash, start + income - 920)
  E.advance(s)
  assert.equal(E.invitation(s, 'exclusive').done, false)
  assert.ok(E.validSave(s))
})
