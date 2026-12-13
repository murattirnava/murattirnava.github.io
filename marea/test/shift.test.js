import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as C from '../src/coast.js'
import * as S from '../src/shift.js'
import { direct, length } from '../src/arrival.js'
import { interior } from '../src/interior.js'
import { wings } from '../src/floors.js'
function live() {
  const s = E.fresh()
  assert(!S.play(s, 0, 1, E))
  assert(C.build(s, 0, false, E))
  assert(!S.play(s, 0, 0, E))
  E.advance(s)
  return s
}
test('the same service orders survive reload, credit exactly once and do not sell rooms twice', () => {
  let s = live()
  const before = s.cash,
    rating = s.rating
  for (const move of [1, 5, 0, 0]) {
    assert(S.play(s, 0, move, E))
    assert.equal(s.cash, before)
    s = JSON.parse(JSON.stringify(s))
    assert(E.validSave(s))
  }
  assert(S.play(s, 0, 1, E))
  assert.equal(s.cash - before, 22500)
  assert.equal(s.rating, rating + 0.05)
  const ledger = structuredClone(s.ledger)
  for (const k of [0, 1, 2, 4]) assert(!S.play(s, 0, k, E))
  assert.deepEqual(s.ledger, ledger)
  const report = E.advance(s)
  assert.equal(report.changes.filter(([label]) => label.startsWith('Karşılama primi')).length, 1)
  assert(E.validSave(s))
  assert(S.play(s, 0, 0, E))
  assert.deepEqual(s.bays[0].shift.moves, [0])
})
test('late keys, overtime, room mismatches, agency sale and fast turn affect margin', () => {
  const g = S.schedule(C.preset(), 2, 0)
  const late = S.review(g, [1, 2, 0, 3, 1])
  assert.equal(late.events[0].time - late.events[0].g.due, 5)
  assert.equal(late.amount, 16000)
  assert.equal(late.stars, 13)
  assert.equal(S.review(g, [1, 5, 1, 0, 1]).amount, 26700)
  assert.equal(S.review(g, [0, 0, 0, 1, 2]).events[0].match, false)
  for (const bad of [[0, 1, 0, 1], [1, 3, 0, 5], [1, 6], [1, 3, 2], [2], [0, NaN], [0, 0, 1, 1, 2, 0]])
    assert.equal(S.review(g, bad), undefined)
})
test('an unfinished shift expires at closing and forged sequences fail validation', () => {
  const s = live()
  S.play(s, 0, 1, E)
  S.play(s, 0, 5, E)
  for (const bad of [
    { day: 1, moves: [0] },
    { day: 3, moves: [1] },
    { day: 2, moves: [] },
    { day: 2, moves: [0, 0, 0, 0] },
    { day: 2, moves: [1, 5, 0, 3] },
    {},
  ]) {
    const x = structuredClone(s)
    x.bays[0].shift = bad
    assert(!E.validSave(x))
  }
  assert(!E.advance(s).changes.some(([label]) => label.startsWith('Karşılama')))
  assert(S.play(s, 0, 0, E))
  assert.deepEqual(s.bays[0].shift.moves, [0])
  const p = C.copy(s.bays[0].draft)
  p.fabric = 1
  assert(C.edit(s, 0, p))
  assert(C.build(s, 0, false, E))
  assert.equal(s.bays[0].shift, undefined)
  assert(E.validSave(s))
})
test('every shift uses distinct real keys and a perfect route exists even on two-room sites', () => {
  const villa = C.preset(3)
  villa.cells[8] = 1
  villa.cells[3] = 3
  for (const plan of [C.preset(), C.preset(1), C.preset(2), villa])
    for (let day = 1; day <= 366; day++) {
      const d = S.schedule(plan, day, day % 3)
      const keys = wings(plan)
        .slice(1)
        .flatMap((f) => f.places)
      assert(d.rooms.every((r) => keys.includes(r.no)))
      assert.equal(new Set(d.rooms.map((r) => r.no)).size, d.rooms.length)
      const moves = [1]
      for (const [j, g] of d.list.entries()) {
        const i = d.rooms.findIndex((a) => a.kit === g.kit)
        moves.push(i + (d.rooms[i].work >= 20 ? 3 : 0))
        if (j === 0) moves.push(0)
      }
      const result = S.review(d, moves)
      assert.equal(result.step, 'done')
      assert(result.perfect)
    }
})
test('camera and animated subjects stay in walkable space through every handoff', () => {
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }),
  }
  const plan = C.preset(),
    levels = wings(plan)
  try {
    for (const f of levels.slice(1)) {
      const hall = interior(f, plan, null, true)
      for (let index = 0; index < f.places.length; index++) {
        const room = { f, index, no: f.places[index] }
        const r = { events: [{ room, g: { id: 2 } }] }
        for (let k = 2; k < length + 0.1; k += 0.08) {
          const shot = direct({ office: levels[0] }, r, 'walk', k)
          assert(hall.clear(shot.from[0], shot.from[2]), room.no + ' camera at ' + k)
          for (const p of shot.actors) assert(hall.clear(p.x, p.z), room.no + ' subject at ' + k)
        }
      }
      hall.dispose()
    }
  } finally {
    delete globalThis.document
  }
})
