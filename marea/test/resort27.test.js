import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../src/reef.js'
import * as E from '../src/engine.js'
import * as C from '../src/coast.js'
import * as D from '../src/streets.js'
import { interior, location, stopAt, wings } from '../src/interior.js'
import { animal } from '../src/marine.js'

test('floor register accounts for all rooms and both managers on every buildable plan', () => {
  for (let i = 0; i < 3; i++) {
    const p = C.preset(i)
    const floors = wings(p)
    assert.deepEqual(floors[0].places, ['Satış müdürü', 'Resepsiyon', 'Genel müdür'])
    const rooms = floors.slice(1).flatMap((f) => f.places)
    assert.equal(new Set(rooms).size, C.design(p, i).rooms)
    for (const f of floors)
      if (p.cells[f.slot] === 2) assert.equal(floors.filter((a) => a.slot === f.slot).length, 2)
  }
  assert.equal(wings(C.preset(3)).length, 0)
})
test('each office and bedroom has a walkable route through the corridor and back to the lift', () => {
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }),
  }
  try {
    const p = C.preset()
    for (const f of wings(p)) {
      const h = interior(f, p, {}, true)
      const stops = [-1, ...f.places.keys()].map((j) => stopAt(f, j))
      for (const [i, start] of stops.entries()) {
        assert(h.clear(start.x, start.z))
        assert.equal(location(f, start), i - 1)
        for (const end of stops) {
          let prev = start
          for (const to of h.path(start, end)) {
            const n = Math.ceil(Math.hypot(to.x - prev.x, to.z - prev.z) / 0.066)
            for (let k = 1; k <= n; k++)
              assert(h.clear(prev.x + ((to.x - prev.x) * k) / n, prev.z + ((to.z - prev.z) * k) / n))
            prev = to
          }
          assert(Math.hypot(end.x - prev.x, end.z - prev.z) < 0.05)
        }
      }
      h.dispose()
    }
  } finally {
    delete globalThis.document
  }
})
test('steering rolls smoothly through both kinds of junction and cruise eases off before each bend', () => {
  let left = 0,
    right = 0
  for (let i = 1; i < 10; i++) {
    const r = D.startDrive(0, i, 1)
    let prev = D.chassis(r)
    for (let j = 0; j < 6000 && !r.done; j++) {
      D.tickDrive(r, false, false, 1 / 60)
      const c = D.chassis(r)
      if (c.steering > 0.1) right++
      if (c.steering < -0.1) left++
      assert(Math.abs(DAngle(prev.yaw - c.yaw)) < 0.028)
      assert(Math.abs(c.steering) < 0.35)
      assert(Number.isFinite(c.wheel))
      if (Math.abs(c.steering) > 0.16) assert(c.speed < 11.2)
      prev = c
    }
    assert(r.done)
    assert.equal(r.rough, 0)
  }
  assert(left > 0 && right > 0)
  function DAngle(x) {
    return Math.atan2(Math.sin(x), Math.cos(x))
  }
})
test('photo records, sale, and collection persist without granting repeat rewards', () => {
  let s = E.fresh()
  assert(!R.sign(s, 0, 0, E))
  assert(!R.capture(s, 9, 3))
  for (let i = 0; i < 9; i++) assert(R.capture(s, i, 3))
  assert(R.capture(s, 0, 1))
  assert.equal(R.seen(s), 9)
  assert.equal(R.points(s, 0), 9)
  const base = s.cash
  assert(R.sign(s, 0, 0, E))
  assert(!R.sign(s, 1, 1, E))
  assert.equal(s.cash, base + 20250)
  s = JSON.parse(JSON.stringify(s))
  assert(E.validSave(s))
  assert.equal(E.quote(s).reef, 0)
  assert(R.capture(s, 9, 3))
  assert.equal(E.quote(s).reef, 5500)
  E.advance(s)
  assert.equal(R.points(s, 0), 0)
  assert.equal(s.reef.net, 25750)
  assert.equal(E.quote(s).reef, 5500)
  assert(E.validSave(s))
})
test('exhibition income follows actual occupancy and settles once even if another deal is signed', () => {
  const s = E.fresh()
  C.build(s, 0, false, E)
  E.advance(s)
  R.capture(s, 0, 3)
  const deal = R.offer(s, 0, 1)
  assert.equal(deal.perk, 2)
  const cash = s.cash
  assert(R.sign(s, 0, 1, E))
  assert.equal(s.cash, cash - 5400)
  assert.equal(E.quote(s).reef, 0)
  assert.equal(E.forecast(s)[1].reef, R.unit(deal) * E.forecast(s)[1].count)
  E.advance(s)
  s.rates = s.rates.map((v) => Math.round(1.38 * v))
  R.capture(s, 3, 1)
  R.sign(s, 1, 0, E)
  assert(E.validSave(s))
  const q = E.quote(s),
    before = structuredClone(s)
  delete before.reef
  const net = R.unit(deal) * q.count
  assert.equal(q.reef, net)
  assert.equal(q.flow - E.quote(before).flow, net)
  const r = E.advance(s)
  E.advance(before)
  assert.equal(s.cash - before.cash, net)
  assert.equal(s.reef.net, -5400 + 2250 + net)
  assert.equal(r.reef.zone, 0)
  assert.equal(E.quote(s).reef, 0)
  assert(E.validSave(s))
})
test('invalid orders and forged animal scores are rejected', () => {
  const s = E.fresh()
  R.capture(s, 0, 2)
  s.cash = 100
  assert(!R.sign(s, 0, 1, E))
  R.sign(s, 0, 0, E)
  for (const edit of [
    (a) => (a.best[9] = 1),
    (a) => (a.shots[4] = 3),
    (a) => (a.deals[0].points = 80),
    (a) => a.deals.push(a.deals[0]),
    (a) => (a.best[0] = -1),
  ]) {
    const bad = structuredClone(s)
    edit(bad.reef)
    assert(!E.validSave(bad))
  }
})
test('camera tracks all subjects from different directions at mobile and desktop frame rates', () => {
  for (const fps of [4, 60]) {
    const p = R.pilot()
    p.auto = true
    let t = 0
    for (const id of [0, 2, 1, 9, 6, 7, 8, 3, 4, 5]) {
      const m = animal(id)
      let ok = false
      for (let j = 0; j < fps * 11; j++) {
        t += 1 / fps
        R.step(p, id, t, 1 / fps, { x: 0, y: 0, z: 0 })
        if (R.lens(p, id, t).stars === 3) {
          ok = true
          break
        }
      }
      assert(ok, 'cannot frame ' + id)
      m.update(t)
      const a = R.subject(id, t)
      assert.deepEqual(m.root.position.toArray(), [a.x, a.y, a.z])
    }
  }
})
