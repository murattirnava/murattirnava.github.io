import test from 'node:test'
import assert from 'node:assert/strict'
import * as N from '../src/night.js'
import * as E from '../src/engine.js'
function serve(s, id, room = N.cast[id].room) {
  return N.serve(s, id, room, N.request(s, id).perk, E)
}
function fill(s) {
  for (const id of N.lineup(s)) {
    const room = N.cast[id].room
    const used = N.table(s).map((x) => x.room)
    assert(
      serve(
        s,
        id,
        used.includes(room)
          ? [0, 1, 2, 3].find((i) => !used.includes(i) && !N.lineup(s).some((j) => N.cast[j].room === i))
          : room,
      ),
    )
    assert(E.validSave(s))
  }
}
test('nonparticipants and previous save files have no night expenses', () => {
  const s = E.fresh()
  assert(E.validSave(s))
  assert(!s.night)
  assert(!N.sign(s, 0, E))
  assert(!N.serve(s, 0, 4, 0, E))
  assert.equal(E.advance(s).night, undefined)
  assert(!s.night)
})
test('unique room, guest, bill and portable partial shift', () => {
  let s = E.fresh()
  const start = s.cash
  assert.equal(serve(s, 0).score, 3)
  assert(!serve(s, 0, 0))
  assert(!serve(s, 1, 2))
  assert(!serve(s, 4, 1))
  assert(!N.sign(s, 0, E))
  s = JSON.parse(JSON.stringify(s))
  assert(E.validSave(s))
  assert(!serve(s, 0))
  serve(s, 1)
  serve(s, 2)
  assert.equal(s.cash - start, 21600)
  assert(N.sign(s, 0, E))
  assert(!N.sign(s, 2, E))
  assert.equal(s.cash - start, 14100)
  const r = E.advance(s)
  assert.equal(r.night, undefined)
  assert.equal(r.flow, s.cash - start)
  assert(E.validSave(s))
  s.rates = [2500, 3200, 5500]
  const estimate = E.quote(s)
  assert.equal(N.forecast(s, estimate), 37000)
  const result = E.advance(s)
  assert.equal(result.night.paid, 37000)
  assert.equal(s.night.net, 51100)
  assert.equal(N.gold(s), 1)
  assert(!N.settle(s, result.q, E))
  assert(E.validSave(s))
  assert.equal(N.request(s, 0).perk, 1)
  E.advance(s)
  assert.equal(serve(s, 0).value, 8300)
})
test('missed promise does not pay, repeat errors break streaks', () => {
  const s = E.fresh()
  fill(s)
  assert(N.sign(s, 1, E))
  E.advance(s)
  assert.equal(s.menu, 1)
  assert.equal(E.advance(s).night.paid, 0)
  assert.equal(N.gold(s), 0)
  assert.equal(s.night.net, 15600)
  E.advance(s)
  assert.equal(N.serve(s, 0, 0, 0, E).score, 0)
  assert.equal(s.night.visits[0].streak, 0)
})
test('all six partnership goals, cumulative rewards and rolling history', () => {
  const s = E.fresh()
  for (let j = 0; j < 50; j++) {
    const ids = N.lineup(s)
    assert.equal(new Set(ids).size, 3)
    s.rates = [3500, 4200, 5900]
    fill(s)
    const client = N.offered(s).find((x) => !(s.night.keys & (1 << x.id))) || N.offered(s)[0]
    assert(N.sign(s, client.id, E))
    E.advance(s)
    s.pool = 1
    s.staff[2] = 6
    s.morale = 98
    s.condition = 100
    s.service = 2
    s.menu = 2
    const count = N.gold(s),
      r = E.advance(s)
    assert(r.night.paid)
    assert.equal(N.gold(s), count + Number(r.night.fresh))
    assert(E.validSave(s))
  }
  assert.equal(N.gold(s), 6)
  assert.equal(s.night.history.length, 12)
  const b = structuredClone(s)
  b.night.keys = 31
  assert(Math.abs(E.quote(s).direct - E.quote(b).direct - 0.05) < 1e-6)
  assert.equal(serve(s, N.lineup(s)[0], 4).score, 3)
})
test('management delegation resolves at most once and imported data is bounded', () => {
  const s = E.fresh()
  for (let j = 0; j < 3; j++) E.advance(s)
  fill(s)
  assert(N.sign(s, 1, E))
  for (const edit of [
    { visits: [] },
    { keys: 64 },
    { day: 2 },
    { job: { id: 8, due: 1 } },
    { guests: [s.night.guests[0], s.night.guests[0]] },
    { history: [{ id: 2, paid: 1000000 }] },
  ]) {
    const b = structuredClone(s)
    Object.assign(b.night, edit)
    assert(!E.validSave(b))
  }
  E.delegate(s, 7)
  assert.equal(s.night.history.length, 1)
  assert(!s.night.job)
  assert(E.validSave(s))
})
