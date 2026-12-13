import test from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../src/coast.js'
import * as E from '../src/engine.js'
import { model, landing, promenade } from '../src/cove-model.js'

const group = (s) => E.standings(s).find((x) => x.name === 'Marea')
test('old saves and unpaid site previews leave the group and its cash untouched', () => {
  const s = E.fresh(),
    q = E.quote(s),
    old = group(s)
  assert.equal(s.bays, undefined)
  assert(E.validSave(s))
  assert.deepEqual(C.price(s, 0), { land: 195000, work: 898000, total: 1093000, wait: 1 })
  const p = C.preset(3)
  C.place(p, 8, 1)
  C.place(p, 2, 3)
  C.place(p, 2, 1)
  assert.equal(p.cells[8], 3)
  assert.equal(p.cells[2], 1)
  assert(C.edit(s, 0, p))
  p.cells[8] = 0
  assert(C.playable(C.get(s, 0).draft))
  assert.equal(s.cash, 1250000)
  assert.deepEqual(E.quote(s), q)
  assert.deepEqual(group(s), old)
  assert(E.validSave(JSON.parse(JSON.stringify(s))))
})
test('deed and works are charged once, beginning with opening day only the live plan earns', () => {
  const s = E.fresh(),
    old = group(s)
  assert(C.build(s, 0, true, E))
  assert(!C.build(s, 0, true, E))
  assert.equal(C.price(s, 0).land, 0)
  assert(C.build(s, 0, false, E))
  assert(!C.build(s, 0, false, E))
  const b = s.bays[0]
  assert.equal(s.cash, 157000)
  assert.equal(b.spent, 1093000)
  assert.deepEqual(group(s), old)
  assert.equal(E.forecast(s)[0].coast, 0)
  assert(E.forecast(s)[1].coast > 0)
  C.edit(s, 0, C.preset(3))
  assert(!C.build(s, 0, false, E))
  E.advance(s)
  assert.equal(b.net, 0)
  assert.equal(group(s).rooms, old.rooms + 14)
  assert.equal(group(s).count, old.count + 1)
  const projected = C.operate(s, 0, b.live, b.rate, E.market(s)).net
  const clone = structuredClone(s)
  delete clone.bays
  assert.equal(E.quote(s).flow - E.quote(clone).flow, projected)
  E.advance(s)
  E.advance(clone)
  assert.equal(s.cash - clone.cash, projected)
  assert.equal(b.net, projected)
  assert.equal(b.nights, 1)
  assert(E.validSave(s))
})
test('incomplete, unaffordable and simultaneous works cannot spend funds', () => {
  const s = E.fresh()
  assert(!C.build(s, 2, false, E))
  C.edit(s, 0, C.preset(3))
  assert(!C.build(s, 0, false, E))
  assert.equal(s.cash, 1250000)
  C.edit(s, 0, C.preset())
  assert(C.build(s, 0, false, E))
  const p = C.preset()
  ;[p.cells[0], p.cells[7]] = [p.cells[7], p.cells[0]]
  C.edit(s, 0, p)
  assert.equal(C.price(s, 0).work, 7500)
  assert(!C.build(s, 0, false, E))
  E.advance(s)
  assert(C.build(s, 0, false, E))
  assert.equal(E.quote(s).coast, 0)
  E.advance(s)
  assert(C.opened(s, 0))
  assert.equal(C.price(s, 0).work, 0)
  assert(!C.build(s, 0, false, E))
})
test('inspection route is ordered, persists and pays once per day and property', () => {
  let s = E.fresh()
  C.build(s, 0, false, E)
  assert(!C.inspect(s, 0, 4, E))
  E.advance(s)
  const cash = s.cash,
    r = s.rating
  assert(!C.inspect(s, 0, 9, E))
  assert(C.inspect(s, 0, 4, E))
  s = JSON.parse(JSON.stringify(s))
  assert(!C.inspect(s, 0, 4, E))
  assert(C.inspect(s, 0, 0, E))
  assert(C.inspect(s, 0, 9, E))
  assert(!C.inspect(s, 0, 9, E))
  assert(!C.inspect(s, 0, 4, E))
  assert.equal(s.cash, cash + 12500)
  assert.equal(s.rating, r + 0.025)
  assert(E.validSave(s))
  E.advance(s)
  assert.equal(C.progress(s, 0), 0)
  assert(C.inspect(s, 0, 4, E))
})
test('coastal views, adjacency, amenities and rate influence the forecast', () => {
  const s = E.fresh(),
    p = C.preset(),
    d = C.design(p, 0)
  assert.equal(d.combo, 2)
  assert.equal(d.bonus, 0.06)
  assert.equal(d.noise, 0)
  assert.equal(C.design(C.preset(1), 1).bonus, 0.1)
  assert.equal(C.design(C.preset(1), 2).bonus, 0.12)
  p.cells[0] = 0
  p.cells[7] = 3
  assert(C.design(p, 0).adr < d.adr)
  p.cells[5] = 2
  assert.equal(C.design(p, 0).noise, 1)
  const m = { demand: 0.8, index: 1 }
  assert(C.operate(s, 0, p, -1, m).sold > C.operate(s, 0, p, 1, m).sold)
})
test('malformed imports cannot be treated as open sites', () => {
  const s = E.fresh()
  C.build(s, 0, false, E)
  for (const corrupt of [
    (b) => b.draft.cells.pop(),
    (b) => (b.draft.cells[0] = 1),
    (b) => (b.live.pier = 3),
    (b) => (b.paid = 0),
    (b) => (b.spent = -1),
    (b) => (b.rate = 3),
    (b) => (b.opens = 900),
  ]) {
    const x = structuredClone(s)
    corrupt(x.bays[0])
    assert(!E.validSave(x))
  }
})
test('every preset and every module can be reached from the shore on the actual navigation mesh', () => {
  const context = {
    fillRect() {},
    strokeRect() {},
    fillText() {},
    createRadialGradient() {
      return { addColorStop() {} }
    },
  }
  globalThis.document = { createElement: () => ({ getContext: () => context }) }
  try {
    const plans = [0, 1, 2, 3].map(C.preset)
    for (let i = 1; i <= 7; i++) {
      const p = C.preset(i % 3)
      p.cells.fill(i === 1 ? 7 : i)
      p.cells[i] = 1
      plans.push(p)
    }
    for (const [i, p] of plans.entries()) {
      const scene = model(p, i % 3, {})
      for (let j = 0; j < 9; j++) {
        let start = landing(9, p)
        const end = landing(j, p)
        assert(scene.clear(start.x, start.z) && scene.clear(end.x, end.z), 'landing ' + i + ' ' + j)
        const route = scene.path(start, end)
        assert(route.length, 'path ' + i + ' ' + j)
        for (const dest of route) {
          const n = Math.ceil(Math.hypot(dest.x - start.x, dest.z - start.z) / 0.11)
          for (let k = 1; k <= n; k++)
            assert(
              scene.clear(start.x + ((dest.x - start.x) * k) / n, start.z + ((dest.z - start.z) * k) / n),
              'collision ' + i + ' ' + j,
            )
          start = dest
        }
        assert(Math.hypot(start.x - end.x, start.z - end.z) < 1)
      }
      if (p.cells.includes(1)) {
        for (let id = 0; id <= 10; id++)
          for (let t = 0; t < 65; t += 0.25) {
            const { x, z } = promenade(p, id, t)
            assert(scene.clear(x, z), 'occupied lane ' + id + ' on layout ' + i)
          }
        scene.animate(10, 11, { position: { x: 0, z: -20 } })
        const visitors = scene.group.children.at(-1)
        assert(visitors.count > 0 && visitors.count <= visitors.instanceMatrix.count)
      }
      scene.dispose()
    }
  } finally {
    delete globalThis.document
  }
})
