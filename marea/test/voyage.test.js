import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as V from '../src/voyage.js'

function finish(s, index = 0, choice = 'swim', fast = false, hit = true, manual = false) {
  const r = V.createRun(s, index, E.quote(s))
  r.phase = 'sail'
  r.assist = !manual
  for (let j = 0; j < 1600 && r.phase !== 'done'; j++) {
    const steer = manual ? Math.max(-1, Math.min(1, V.bearing(r) * 1.65)) : 0
    V.tick(r, { fast, steer }, 0.075)
    if (r.phase === 'choice') V.decide(r, choice)
    if (r.phase === 'photo') {
      r.focus = hit ? 1.45 / 2.75 : 0
      V.shutter(r)
    }
  }
  assert.equal(r.phase, 'done')
  assert.equal(r.next, r.path.length)
  assert.ok(Math.hypot(r.x - V.port[0], r.z - V.port[1]) <= 11)
  return r
}
test('every route, fork and motor can complete without grounding', () => {
  const s = E.fresh()
  s.sea = { ...V.chart(s), stamps: [1, 1, 0] }
  for (let i = 0; i < 3; i++)
    for (const c of ['swim', 'photo'])
      for (const fast of [true, false])
        for (const engine of [0, 1]) {
          s.sea.mods[1] = engine
          const r = finish(s, i, c, fast)
          assert.equal(r.hits, 0)
          assert.equal(V.reward(r).sprint, fast ? 5500 : 0)
          assert.equal(r.photo, c === 'photo')
          assert.equal(r.path.length, V.routes[i].path.length + Number(r.photo))
        }
})
test('first return pays once per game day, night opens after both paid routes and survives reload', () => {
  const s = E.fresh(),
    before = s.cash
  assert.equal(V.createRun(s, 2, E.quote(s)), undefined)
  const r = finish(s)
  assert.equal(V.settle(s, r, E), true)
  assert.equal(s.cash, before + 21300)
  assert.equal(V.settle(s, r, E), false)
  const free = finish(s, 1)
  assert.equal(free.practice, true)
  assert.equal(V.settle(s, free, E), false)
  assert.equal(s.cash, before + 21300)
  assert.equal(V.unlocked(s, 2), false)
  E.advance(s)
  assert.equal(V.settle(s, free, E), false)
  const second = finish(s, 1, 'photo')
  assert.equal(V.settle(s, second, E), true)
  const save = JSON.parse(JSON.stringify(s))
  assert.ok(E.validSave(save))
  assert.deepEqual(save.sea.stamps, [1, 1, 0])
  assert.equal(save.sea.photos, 1)
  assert.ok(V.unlocked(save, 2))
  assert.ok(finish(save, 2).practice)
  E.advance(save)
  assert.ok(V.settle(save, finish(save, 2), E))
  assert.ok(E.validSave(save))
})
test('upgrades spend real ledger amounts once and affect quotes, turbo and photographs', () => {
  const s = E.fresh(),
    before = s.cash
  const first = finish(s, 0, 'photo', true)
  for (let i = 0; i < 3; i++) {
    assert.ok(V.refit(s, i, E.book))
    assert.equal(V.refit(s, i, E.book), false)
  }
  assert.equal(s.cash, before - 234000)
  const full = finish(s, 0, 'photo', true)
  assert.ok(full.t < first.t)
  assert.equal(V.reward(full).souvenir, 22500)
  assert.equal(V.reward(first).souvenir, 14500)
  assert.equal(V.reward(finish(s, 0, 'photo', true, false)).souvenir, 0)
  assert.equal(V.createRun(s, 0, { count: 60, m: {} }).guests, 10)
  assert.equal(V.createRun(s, 1, { count: 0, m: {} }).practice, true)
  assert.equal(V.createRun(s, 0, { count: 20, m: { rain: true } }).guests, 3)
  assert.ok(E.validSave(s))
  const broke = E.fresh()
  broke.cash = 0
  assert.equal(V.refit(broke, 1, E.book), false)
})
test('turning by hand wins a skipper bonus and grounding cancels it', () => {
  const r = finish(E.fresh(), 0, 'swim', false, true, true)
  assert.equal(V.reward(r).skipper, 9000)
  r.phase = 'sail'
  r.next = 0
  r.x = 59
  r.z = 46
  V.tick(r, { fast: true }, 0.16)
  assert.equal(r.hits, 1)
  assert.ok(Math.hypot(r.x - 59, r.z - 46) >= 30.2)
  const z = V.reward(r)
  assert.equal(z.skipper + z.tip + z.sprint, 0)
  assert.equal(z.damage, 3500)
  r.hits = 90
  assert.equal(V.reward(r).paid, 0)
})
test('interruptions, malformed saves and invalid commands cannot unlock or award trips', () => {
  const s = E.fresh()
  assert.ok(E.validSave(s))
  const r = V.createRun(s, 0, E.quote(s))
  V.tick(r, { fast: true }, 0.1)
  V.decide(r, 'photo')
  assert.equal(r.t, 0)
  assert.equal(r.phase, 'ready')
  assert.equal(V.settle(s, r, E), false)
  assert.equal(V.createRun(s, 4, E.quote(s)), undefined)
  for (const sea of [
    null,
    {},
    { ...V.chart(s), mods: [3, 0, 0] },
    { ...V.chart(s), stamps: [1, 1, 1] },
    { ...V.chart(s), day: 12 },
  ]) {
    assert.equal(E.validSave({ ...s, sea }), false)
  }
})
