import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as G from '../src/galas.js'
import { arrive } from '../src/district.js'
import * as V from '../src/voyage.js'
test('first refusal can only convert once, at the client counter', () => {
  const s = E.fresh(),
    cash = s.cash
  assert(!G.bid(s, 2, E))
  assert.equal(s.cash, cash)
  assert(E.validSave(s))
  assert(!G.bid(s, 1, E))
  assert(G.bid(s, 0, E))
  assert(!G.bid(s, 0, E))
  assert.equal(s.cash, cash + 36000)
  assert(!G.cue(s, 0, true))
})
test('pickups, practice cruise, interruption and final ledger close exactly once', () => {
  let s = E.fresh()
  const cash = s.cash
  assert(G.bid(s, 1, E))
  G.plan(s, 1, 1)
  G.plan(s, 2, 1)
  const original = G.costs(s, E).total
  assert(!G.supply(s, 'city', 4))
  assert(!G.supply(s, 'sea', 0))
  arrive(s, 8, E)
  const run = V.createRun(s, 1, E.quote(s))
  run.practice = true
  V.settle(s, run, E)
  assert(!G.pending(s).sea)
  run.phase = 'done'
  V.settle(s, run, E)
  assert.equal(original - G.costs(s, E).total, 40500)
  assert(G.choose(s, 0))
  assert(!G.plan(s, 1, 0))
  assert(!G.choose(s, 1))
  assert(G.cue(s, 0, true))
  assert(!G.cue(s, 0, true))
  s = JSON.parse(JSON.stringify(s))
  assert(E.validSave(s))
  assert(!G.settle(s, E))
  G.cue(s, 1, true)
  G.cue(s, 2, true)
  const r = G.settle(s, E)
  assert.equal(r.score, 100)
  assert.equal(r.stars, 5)
  assert.equal(r.net, 105640)
  assert.equal(s.cash, cash + r.net)
  assert(!G.settle(s, E))
  assert(!G.open(s))
  assert.equal(s.gala.medals, 1)
  assert(E.validSave(s))
})
test('closing forecast accounts for the advance, skips no deadlines and never mutates booking', () => {
  const s = E.fresh()
  G.bid(s, 0, E)
  for (let i = 0; i < 2; i++) {
    assert.equal(G.closingFlow(s, E), 0)
    assert(!E.advance(s).gala)
    assert(E.validSave(s))
  }
  const amount = G.closingFlow(s, E)
  assert.equal(G.pending(s).choice, -1)
  const r = E.advance(s)
  assert(r.gala.auto)
  assert.equal(r.gala.net - 36000, amount)
  assert(r.changes.some(([desc, n]) => desc.includes('avans sonrası') && n === amount))
  assert(G.open(s))
  assert(E.validSave(s))
  assert(!E.advance(s).gala)
})
test('four careers grant lasting cost cuts, capped at four badges and twelve archived shows', () => {
  const s = E.fresh()
  for (let i = 0; i < 16; i++) {
    assert(G.bid(s, 0, E))
    const c = G.client(s)
    c.match.forEach((v, j) => G.plan(s, j, v))
    if (i === 4) {
      const cost = G.costs(s, E)
      assert.equal(cost.sea, 12000)
      assert.deepEqual(cost.items, [20706, 12800, 13600])
    }
    G.supply(s, 'sea', c.route)
    G.supply(s, 'city', 8)
    G.choose(s, c.best)
    for (let j = 0; j < 3; j++) G.cue(s, j, true)
    const r = G.settle(s, E)
    assert.equal(r.award, i < 4 ? 1 << i : 0)
    assert(E.validSave(s))
    for (let n = 0; n < 3; n++) E.advance(s)
  }
  assert.equal(s.gala.medals, 15)
  assert.equal(s.gala.history.length, 12)
  assert(E.validSave(s))
})
test('old careers remain valid, reject corrupted counters, stages and plans', () => {
  const s = E.fresh()
  assert(E.validSave(s))
  G.bid(s, 0, E)
  for (const edit of [
    { plan: [2, 3, 1] },
    { step: 3 },
    { hits: 1 },
    { choice: 3 },
    { price: 0 },
    { start: 5 },
  ]) {
    const t = structuredClone(s)
    Object.assign(t.gala.booking, edit)
    assert(!E.validSave(t))
  }
})
