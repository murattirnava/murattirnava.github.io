import test from 'node:test'
import assert from 'node:assert/strict'
import * as R from '../src/streets.js'
import * as E from '../src/engine.js'
import * as D from '../src/district.js'
import * as V from '../src/voyage.js'

test('all 90 town journeys stay on streets, including every permitted turn', () => {
  let routes = 0
  for (let a = 0; a < 10; a++)
    for (let b = 0; b < 10; b++)
      if (a !== b) {
        const r = R.startDrive(a, b, 1)
        for (const { sign } of R.turns(r)) {
          const other = R.startDrive(a, b, 1)
          R.tickDrive(other, true, false, 0.1)
          const before = R.sample(other.path, other.d)
          assert.ok(R.chooseTurn(other, sign))
          assert.deepEqual(R.sample(other.path, other.d), before)
          assert.equal(other.path.seq.at(-1), b)
        }
        for (let k = 0; k < 400 && !r.done; k++) {
          R.tickDrive(r, false, false, 0.25)
          const { x, z } = R.sample(r.path, r.d)
          assert.ok(R.xs.some((n) => Math.abs(n - x) < 6.9) || R.zs.some((n) => Math.abs(n - z) < 6.9))
        }
        const { x, z } = R.sample(r.path, r.d)
        assert.ok(r.done)
        assert.ok(Math.hypot(x - R.places[b][2], z - R.places[b][3]) < 2.05)
        assert.equal(r.rough, 0)
        routes++
      }
  assert.equal(routes, 90)
})
test('continuous free drive, queued junctions, brake and parking', () => {
  const r = R.roam(0, 1)
  assert.equal(r.to, 1)
  assert.ok(R.chooseTurn(r, -1))
  assert.equal(r.to, 5)
  for (let k = 0; k < 1800; k++) R.tickDrive(r, true, false, 0.25)
  assert.ok(!r.done)
  assert.ok(r.path.seq.length < 10)
  for (let k = 0; k < 10; k++) R.tickDrive(r, false, true, 0.25)
  assert.equal(r.speed, 0)
  r.park = true
  for (let k = 0; k < 200; k++) R.tickDrive(r, true, false, 0.25)
  assert.ok(r.done)
})
test('VIP transfer pays only on arrival, once per day, less for a rough journey', () => {
  const s = E.fresh(),
    base = s.cash
  const r = R.startDrive(0, 1, 1, true)
  assert.equal(D.arrive(s, 1, E, r), '')
  while (!r.done) R.tickDrive(r, false, false, 0.25)
  D.arrive(s, 1, E, r)
  assert.equal(s.cash, base + 26000)
  D.arrive(s, 1, E, r)
  assert.equal(s.cash, base + 26000)
  const result = E.advance(s)
  const before = s.cash
  const rushed = R.startDrive(0, 8, 2, true)
  while (!rushed.done) R.tickDrive(rushed, true, false, 0.25)
  assert.ok(rushed.rough > 0)
  D.arrive(s, 8, E, rushed)
  assert.equal(s.cash, before + D.transfer(s)[2])
  assert.equal(s.city.trips, 2)
  assert.ok(E.validSave(s))
})
test('land auction seals one bid per parcel and round, ties lose, only wins cost cash', () => {
  const s = E.fresh(),
    before = s.cash
  assert.ok(D.transact(s, 5, 'bid', 2, E))
  assert.equal(s.cash, before)
  assert.equal(D.transact(s, 5, 'bid', 3, E), undefined)
  assert.equal(D.transact(s, 5, 'build', 0, E), undefined)
  for (let j = 0; j < 3; j++) E.advance(s)
  const top = D.auction(s, 0, E).top.amount
  const balance = s.cash
  assert.ok(D.transact(s, 5, 'bid', 3, E))
  assert.ok(s.city.plots[0].paid > top)
  assert.equal(s.cash, balance - s.city.plots[0].paid)
  assert.equal(D.transact(s, 5, 'bid', 3, E), undefined)
  assert.ok(E.validSave(s))
})
test('all three hotels open on schedule and their forecasts settle into the profit and cash exactly once', () => {
  const s = E.fresh()
  s.cash = 5000000
  for (let i = 0; i < 3; i++) {
    assert.ok(D.transact(s, 5 + i, 'bid', 3, E))
    assert.ok(D.transact(s, 5 + i, 'build', i, E))
    assert.equal(D.transact(s, 5 + i, 'build', 1, E), undefined)
    assert.equal(D.transact(s, 5 + i, 'rate', 2, E), undefined)
  }
  assert.equal(E.quote(s).district, 0)
  for (let i = 0; i < 9; i++) {
    E.choose(s, 2)
    const before = s.cash,
      q = E.quote(s),
      balance = s.city.net,
      booked = s.ledger.length
    const count = D.parcels.map((_, j) => D.lotQuote(s, j, q.m)).filter((x) => x.rooms > 0).length
    assert.equal(count, Math.min(3, Math.floor(i / 2)))
    const copy = structuredClone(s)
    delete copy.city
    assert.equal(q.profit - E.quote(copy).profit, q.district)
    const result = E.advance(s)
    assert.equal(s.city.net, balance + q.district)
    assert.equal(s.cash, before + q.flow + E.sum(result.changes.slice(booked).map((entry) => entry[1])))
    assert.ok(E.validSave(s))
  }
  const rate = D.lotQuote(s, 0, E.market(s)).rate
  assert.ok(D.transact(s, 5, 'rate', 2, E))
  assert.ok(D.lotQuote(s, 0, E.market(s)).rate > rate)
})
test('partnership and market savings expire, a rejected negotiation cannot be replayed', () => {
  const s = E.fresh()
  const old = E.quote(s)
  assert.ok(D.transact(s, 2, 'partner', 1, E))
  assert.ok(E.quote(s).count > old.count)
  assert.equal(D.transact(s, 2, 'partner', 0, E), undefined)
  assert.ok(D.referrals(s, 4) > 0)
  assert.equal(D.referrals(s, 5), 0)
  const cost = E.quote(s).serviceCost
  assert.ok(D.transact(s, 8, 'source', 0, E))
  assert.ok(E.quote(s).serviceCost < cost)
  assert.equal(D.transact(s, 8, 'source', 0, E), undefined)
  const copy = structuredClone(s)
  delete copy.city
  assert.equal(E.quote(s, 6).serviceCost, E.quote(copy, 6).serviceCost)
  const t = E.fresh()
  const before = t.cash
  D.transact(t, 3, 'partner', 0, { ...E, rand: () => 0.99 })
  assert.equal(t.cash, before)
  assert.equal(D.transact(t, 3, 'partner', 1, E), undefined)
  assert.ok(E.validSave(t))
})
test('yachts are owned permanently and complement existing shipyard upgrades', () => {
  const s = E.fresh()
  V.refit(s, 0, E.book)
  const base = s.cash
  assert.ok(D.transact(s, 1, 'yacht', 2, E))
  assert.equal(s.cash, base - 485000)
  const r = V.createRun(s, 0, { count: 80, m: {} })
  assert.equal(r.guests, 16)
  assert.equal(V.reward(r).base, 16 * (2100 + 1800))
  D.transact(s, 1, 'yacht', 0, E)
  D.transact(s, 1, 'yacht', 2, E)
  assert.equal(s.cash, base - 485000)
  assert.ok(E.validSave(JSON.parse(JSON.stringify(s))))
})
test('legacy careers and malformed district records', () => {
  const s = E.fresh()
  assert.ok(E.validSave(s))
  for (const city of [
    null,
    [],
    {},
    { ...D.town(s), yacht: 1 },
    { ...D.town(s), plots: [null, null, null] },
    { ...D.town(s), fleet: [1, 1, 2] },
    { ...D.town(s), ride: 16 },
  ]) {
    assert.equal(E.validSave({ ...s, city }), false)
  }
  s.cash = 100
  assert.equal(D.transact(s, 5, 'bid', 1, E), undefined)
  assert.equal(D.transact(s, 1, 'yacht', 1, E), undefined)
  assert.equal(s.cash, 100)
})
