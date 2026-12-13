import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as S from '../src/season.js'
import * as A from '../src/atelier.js'

function close(s, n = 1) {
  for (let i = 0; i < n; i++) {
    const start = s.cash - E.sum(s.ledger.map((v) => v[1]))
    const report = E.advance(s)
    assert.equal(report.flow, s.cash - start)
    assert.ok(E.validSave(JSON.parse(JSON.stringify(s))), 'save failed on day ' + s.day)
  }
}
test('v1 players can enter the league mid-career without losing progress', () => {
  const s = E.fresh()
  s.day = 500
  assert.ok(E.validSave(s))
  assert.equal(S.lap(s), 1)
  close(s, 28)
  assert.equal(S.lap(s), 1)
  assert.equal(s.season.history.length, 1)
  assert.equal(S.period(s), 2)
  assert.equal(E.sum(s.season.points), 0)
  const before = E.quote(s)
  assert.ok(S.learn(s, 1))
  assert.ok(E.quote(s).serviceCost < before.serviceCost)
  assert.ok(!E.validSave({ ...s, season: { ...s.season, skills: [9, 9, 9, 9] } }))
})
test('future tender inventory, settlement and advance offset', () => {
  const s = E.fresh(),
    t = S.tender(s, -10, 30)
  assert.ok(S.bid(s, -10, 30))
  assert.ok(t.won)
  assert.equal(s.cash, 1250000 + t.advance)
  assert.equal(S.bid(s, -10, 30), false)
  assert.equal(E.free(s, 4), 22)
  assert.equal(E.free(s, 5), 14)
  assert.equal(E.quote(s).offset, 0)
  assert.equal(E.quote(s, 5).guaranteed, 8)
  assert.equal(E.quote(s, 9).guaranteed, 0)
  assert.ok(!E.validSave({ ...s, contracts: Array(3).fill(s.contracts[0]) }))
  close(s, 4)
  let offset = 0
  for (let i = 0; i < 4; i++) {
    offset += E.quote(s).offset
    close(s)
  }
  assert.equal(offset, t.advance)
  assert.equal(s.season.trust[0], 2)
  assert.equal(s.contracts.length, 0)
})
test('lost tender cannot be retried, failed service triggers penalty once', () => {
  const s = E.fresh()
  assert.ok(S.bid(s, 15, 60))
  assert.equal(s.contracts.length, 0)
  assert.equal(s.cash, 1250000)
  assert.ok(!S.bid(s, -15, 0))
  const u = E.fresh()
  S.bid(u, -15, 0)
  const amount = u.contracts[0].amount
  close(u, 7)
  u.condition = 20
  const rpt = E.advance(u)
  assert.ok(rpt.changes.some(([k, v]) => k.includes('kesintisi') && v === -Math.round(amount * 0.12)))
  assert.equal(u.season.delivery, 0)
  assert.ok(!E.advance(u).changes.some(([k]) => k.includes('kesintisi')))
})
test('date pricing leaves contracts and other dates untouched', () => {
  const s = E.fresh()
  E.sign(s, 0)
  const q = E.quote(s, 3)
  assert.ok(S.schedule(s, 3, 20))
  assert.equal(S.schedule(s, 15, 20), false)
  assert.equal(E.quote(s, 3).deal, q.deal)
  assert.equal(E.quote(s, 3).rates[0], 5520)
  assert.deepEqual(E.quote(s).rates, E.base)
  close(s, 2)
  assert.equal(E.quote(s).rates[0], 5520)
  close(s)
  assert.deepEqual(s.season.plan, {})
})
test('visits, guest arcs, callbacks, skips and limited permanent bonuses', () => {
  const s = E.fresh(),
    t = E.fresh()
  S.answer(s, 1, 1)
  assert.equal(S.affinity(s), 2)
  assert.ok(!S.answer(s, 0))
  S.answer(t, 0)
  close(s)
  close(t)
  assert.notEqual(S.story(s).text, S.story(t).text)
  for (let i = 0; i < 47; i++) {
    const h = S.story(s)
    assert.ok(S.answer(s, 0, h.spot))
    close(s)
  }
  assert.equal(s.season.loyal, 16)
  assert.equal(s.season.results.length, 16)
  const z = E.fresh()
  close(z, 3)
  assert.equal(z.season.results.length, 0)
  assert.ok(!E.validSave({ ...z, season: { ...z.season, guest: [0, 2] } }))
})
test('leased hotels pay rent on all 28 days, then leave portfolio or become owned', () => {
  const s = E.fresh(),
    t = S.leaseTerms(8),
    profit = E.branchQuote(s, 8).profit
  assert.ok(S.lease(s, 8))
  assert.equal(E.quote(s).branch, profit - t.rent)
  assert.equal(E.quote(s, 29).branch, 0)
  assert.equal(S.owned(s).length, 0)
  close(s, 27)
  const u = structuredClone(s)
  u.cash = 1e8
  assert.ok(S.convert(u, 8))
  assert.ok(!S.convert(u, 8))
  assert.equal(u.portfolio[8].paid, E.properties[8].price)
  close(u)
  close(s)
  assert.deepEqual(u.owned, [8])
  assert.equal(E.current(s), -1)
  assert.equal(E.quote(s).branch, 0)
  assert.ok(E.validSave(s))
})
test('renovation reserves property, honors only adjacent upgrades, and requires delivery payment', () => {
  const s = E.fresh(),
    g = A.plot(8)
  g[1] = 3
  g[2] = 1
  g[4] = 2
  g[9] = 1
  const d = A.design(8, g)
  assert.deepEqual(d.projects, [1, 1, 1])
  assert.ok(A.build(s, 8, g))
  assert.equal(s.cash, 1250000 - d.deposit)
  assert.ok(!S.lease(s, 8))
  assert.ok(E.purchase(s, 'buy', 8))
  assert.ok(!A.handover(s))
  assert.ok(!E.validSave({ ...s, work: { ...s.work, due: 0 } }))
  close(s, d.days)
  assert.equal(s.owners[8], undefined)
  const u = structuredClone(s)
  u.cash = 0
  assert.ok(!A.handover(u))
  assert.ok(A.abandon(u))
  assert.equal(u.cash, 0)
  s.cash = 1e8
  assert.ok(A.handover(s))
  assert.equal(s.portfolio[8].paid, d.total)
  assert.deepEqual(s.portfolio[8].projects, d.projects)
  assert.ok(!A.handover(s))
  assert.ok(E.validSave(s))
})
test('five years with changing contracts, delegation, branches, upgrades and export', () => {
  const s = E.fresh()
  s.auto = true
  s.cash = 7e7
  S.start(s).autoGuest = true
  for (let i = 0; i < 1826; i++) {
    if (i % 4 === 0) S.bid(s, -5, 30)
    if (i % 9 === 0) E.sign(s, 0)
    if (i % 31 === 0) S.lease(s, i % 40)
    if (i % 8 === 0) S.learn(s, (i / 8) % 4)
    if (i % 3 === 0) S.schedule(s, s.day + 4, 10)
    if (s.condition < 75) E.purchase(s, 'care')
    if (s.morale < 55) E.purchase(s, 'rest')
    if (i % 12 === 0 && i > 3) {
      E.delegate(s, 7, 0)
      i += 6
    } else {
      S.answer(s, 0)
      E.advance(s)
    }
    assert.ok(E.validSave(s), 'day ' + s.day)
    assert.ok(E.free(s) >= 0)
  }
  assert.ok(s.day > 1825)
  assert.equal(s.season.history.length, 24)
  assert.ok(JSON.stringify(s).length < 2e6)
})
test('a franchise requires deeds, settles weekly, fails audits, then expires', () => {
  const s = E.fresh()
  s.cash = 2e8
  E.purchase(s, 'buy', 0)
  S.lease(s, 1)
  assert.ok(!S.license(s, 0))
  S.convert(s, 1)
  for (const i of s.owned) s.portfolio[i].rating = 9.2
  assert.ok(S.license(s, 0))
  assert.ok(!S.license(s, 0))
  close(s, 6)
  const result = E.advance(s)
  assert.ok(result.changes.some(([k, v]) => k.includes('isim hakkı') && v === 7 * 26000))
  for (const i of s.owned) s.portfolio[i].rating = 4
  close(s, 6)
  assert.ok(E.advance(s).season.news.some((t) => t.includes('Ödeme yok')))
  close(s, 14)
  assert.deepEqual(s.season.licenses, {})
})
