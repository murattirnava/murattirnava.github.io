import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as C from '../src/coast.js'
import * as S from '../src/shift.js'
import * as D from '../src/supper.js'

const first = [1, 4, 5, 6, 8, 10, 7, 9]
const plated = [1, 4, 23, 49, 71, 5, 6, 8, 10, 7, 9]
const reload = (s) => JSON.parse(JSON.stringify(s))
test('both stations work in parallel while two hot dishes queue, staffing and upgrades matter', () => {
  const s = E.fresh(),
    p = D.snapshot(s)
  const r = D.run(p, first.slice(0, 4))
  assert.deepEqual(
    r.orders.map((q) => [q.start, q.ready]),
    [
      [0, 9],
      [0, 4],
      [9, 15],
    ],
  )
  assert.equal(r.minute, 0)
  assert.equal(D.run(p, [2]).travel, 1)
  assert.equal(D.run(p, [3]).hold, 7)
  assert(D.play(s, 1, E))
  s.staff[2] = 7
  s.level[1] = 2
  const plus = D.run(D.snapshot(s), [1, 4])
  assert.equal(plus.orders[0].ready, 7)
  assert.equal(plus.hold, 5)
  assert.deepEqual(D.evening(s).plan, p)
})
test('serve order and the choice between time and money change the outcome', () => {
  const p = D.snapshot(E.fresh())
  const good = D.run(p, first)
  const late = D.run(p, [1, 4, 5, 6, 7, 10, 8, 9])
  const paid = D.run(p, [1, 4, 5, 6, 8, 11, 7, 9])
  assert.equal(good.minute, 18)
  assert.equal(good.net, 30750)
  assert.equal(good.stars, 15)
  assert.equal(late.orders[1].served.fresh, false)
  assert(late.net < good.net)
  assert.equal(paid.cost - good.cost, 2600)
  assert.equal(paid.net, good.net - 2600)
  assert.equal(paid.orders[0].served.at, 12)
  assert.equal(good.orders[0].served.at, 15)
})
test('three precise drops, a reload between each move and exactly one daily payment', () => {
  let s = E.fresh()
  const before = s.cash
  for (const m of plated) {
    assert.equal(s.cash, before)
    assert(D.play(s, m, E))
    s = reload(s)
    assert(E.validSave(s))
  }
  assert.equal(s.cash - before, 33450)
  assert.equal(s.supper.seals, 1)
  const save = reload(s)
  for (const m of [0, 7, 9, 11, 23]) assert(!D.play(s, m, E))
  assert.deepEqual(s, save)
  const report = E.advance(s)
  assert.deepEqual(
    report.changes.filter(([k]) => k.startsWith('Gün batımı sofrası')),
    [['Gün batımı sofrası · Net servis geliri', 33450]],
  )
  assert(D.play(s, 0, E))
  assert.deepEqual(s.supper.moves, [0])
  assert.equal(s.supper.seals, 1)
})
test('invalid tickets, altered seal counts, extra drops and repeated servings are rejected', () => {
  const s = E.fresh(),
    p = D.snapshot(s)
  for (const moves of [
    [],
    [0, 4, 4],
    [0, 5, 7],
    [0, 4, 23, 49, 71, 71],
    [0, 4, 84],
    [0, 4, 7, 5],
    [0, 4, 7, 10, 7],
    [1, 4, 7, 23],
    [0, 4, 23, 7, 10, 5, 84],
    [0, 4, -2],
    [0, 4, 4.5],
  ]) {
    assert(!E.validSave({ ...s, supper: { plan: p, moves, seals: 0 } }))
  }
  assert(D.play(s, 0, E))
  for (const plan of [
    { ...p, guests: [null, null, null] },
    { ...p, day: 2 },
    { ...p, master: true },
    { ...p, level: 4 },
  ])
    assert(!E.validSave({ ...s, supper: { ...s.supper, plan } }))
  assert(!E.validSave({ ...s, supper: { ...s.supper, seals: 1 } }))
  assert.equal(D.run(p, [0, 4, 12, 12, 12]).garnish, 0)
  assert.equal(D.hit(0, 15), true)
  assert.equal(D.hit(0, 16), false)
})
test('perfect welcomes return for dinner at their assigned rooms and tip extra', () => {
  const s = E.fresh()
  assert(C.build(s, 0, false, E))
  E.advance(s)
  const noGuests = D.snapshot(s)
  for (const move of [1, 5, 0, 0, 1]) assert(S.play(s, 0, move, E))
  const p = D.snapshot(s)
  assert.deepEqual(
    p.guests.map((g) => g.room),
    [713, 911, 912],
  )
  assert.equal(D.run(p, first).net - D.run(noGuests, first).net, 2400)
  assert(D.play(s, 0, E))
  assert(E.validSave(s))
})
test('gold menu applies from the next dinner after three seals, including after a missed day', () => {
  const s = E.fresh()
  for (const moves of [first, [3, 4, 5, 6, 7, 10, 8, 9], [0, 4, 5, 6, 8, 11, 7, 9]]) {
    for (const move of moves) assert(D.play(s, move, E))
    assert(!s.supper.plan.master)
    assert(E.validSave(s))
    E.advance(s)
  }
  assert.equal(s.supper.seals, 3)
  E.advance(s)
  const p = D.evening(reload(s)).plan
  assert(p.master)
  assert.equal(D.run(p, first).net - D.run({ ...p, master: false }, first).net, 2500)
})
test('a perfect service is achievable on each day of the full menu and crisis cycle', () => {
  const s = E.fresh()
  for (s.day = 1; s.day <= 24; s.day++) {
    const p = D.snapshot(s)
    function solve(moves) {
      const r = D.run(p, moves)
      if (!r || r.deliveries.some((q) => q.served.stars !== 5)) return false
      if (r.step === 'done') return r.perfect
      const actions = r.step === 'hire' ? [0, 1, 2, 3] : r.step === 'snag' ? [10, 11] : [4, 5, 6, 7, 8, 9]
      return actions.some((m) => solve([...moves, m]))
    }
    assert(solve([]), 'day ' + s.day)
  }
})
