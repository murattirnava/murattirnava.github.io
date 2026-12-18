import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as S from '../src/season.js'
import * as R from '../src/revenue.js'
import * as A from '../src/away.js'
import {vault} from '../src/vault.js'
import {autoProfile,profiles,resolution,adapt} from '../src/mobile.js'
test('v1 import is isolated, alternate tab conflicts are rejected, previous valid generation survives',()=>{
  const m=new Map(), db={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}
  m.set('old',JSON.stringify(E.fresh()))
  const a=vault(db,'a','old'), b=vault(db,'a')
  const s=a.load(),t=b.load()
  E.advance(s);a.write(s)
  assert.throws(()=>b.write(t),/stale/)
  m.set('a','{')
  const c=vault(db,'a')
  assert.deepEqual(c.load(),E.fresh())
  assert(c.recovered())
  c.write(s)
  assert.equal(m.get('a.backup'),m.get('old'))
  assert.throws(()=>c.write({...s,cash:Infinity}))
  assert.equal(vault(db,'a').load().day,2)
})
test('four graphics budgets and bounded adaptation',()=>{
  assert.deepEqual([2,4,8,12].map(hardwareConcurrency=>autoProfile({hardwareConcurrency,deviceMemory:8})),[0,1,2,3])
  for(const p of profiles){
    const r=resolution(1920,1080,3,p)
    assert(1920*1080*r*r<=p.pixels+1)
    assert.equal(adapt(.64,80,p.fps),.64)
    assert.equal(adapt(1,12,p.fps),1)
  }
})
test('mandate is exclusive across legacy tenders and advances settle exactly once',()=>{
  const s=E.fresh(),o={...R.opening,exclusive:1,deposit:80}
  const {c}=R.negotiate(s,o)
  assert(R.accept(s,o));assert(!R.accept(s,o));assert(!E.sign(s,1));assert(!S.bid(s,0,30))
  assert.equal(s.cash,1250000+c.advance)
  let total=c.advance
  for(let d=0;d<28;d++){
    assert(E.validSave(s))
    const q=E.quote(s)
    assert(q.count<=q.rooms)
    total+=q.deal-q.offset
    E.advance(s)
  }
  assert.equal(total,c.amount)
  assert(E.sign(s,0))
})
test('counterproposal, constrained inventory and scenario delta agree with quotes',()=>{
  const s=E.fresh()
  assert(!R.accept(s,{...R.opening,deposit:80,eb:5}))
  const before=R.forecast(s,28)
  const d=R.negotiate(s,R.opening)
  assert(R.accept(s,R.opening))
  assert.equal(R.forecast(s,28).gop-before.gop,d.delta)
  assert(!R.accept(s,R.opening))
  assert(!E.validSave({...s,contracts:[d.c,d.c]}))
})
test('advisor does not mutate career and only changes first 14 nights',()=>{
  const s=E.fresh()
  const x=R.advice(s,90)
  assert.deepEqual(s,E.fresh())
  assert.equal(x.rows.length,90)
  R.apply(s,90,x.best.shift)
  assert.equal(R.forecast(s,90).gop-x.gop,x.best.delta)
  assert.equal(S.shift(s,15),0)
})
test('one-shot offline mandate survives restart, rejects time jumps and respects spending',()=>{
  for(const days of A.limits.days){
    const s=E.fresh()
    assert(A.arm(s,{...A.rules,days,budget:500000},1000))
    assert(!A.arm(s,A.rules,2000))
    const v=A.settle(structuredClone(s),1000+30*A.duration)
    assert.equal(v.day,days+1)
    assert.equal(v.returnLog.net,v.cash-s.cash)
    assert(!A.settle(v,100000))
    assert(E.validSave(v))
    for(const now of [900,1000+32*24*A.duration])assert.equal(A.settle(s,now).day,1)
  }
  const s=E.fresh()
  A.arm(s,{...A.rules,budget:0},1000)
  assert.equal(A.settle(s,1000+4*A.duration).day,1)
})
import {gear,tickDrive,roam} from '../src/streets.js'
test('a moving car cannot shift. Reverse moves back and stops at segment boundary',()=>{
  const r=roam(0,1)
  for(let n=0;n<10;n++)tickDrive(r,true,false,.2)
  assert(!gear(r))
  for(let n=0;n<8;n++)tickDrive(r,false,true,.2)
  const before=r.d
  assert(gear(r))
  tickDrive(r,true,false,.2)
  assert(r.d<before)
  for(let n=0;n<90;n++)tickDrive(r,true,false,.2)
  assert.equal(r.d,0)
  assert(gear(r))
  assert(!r.reverse)
})
import * as C from '../src/coast.js'
import * as Desk from '../src/shift.js'
import {snapshot} from '../src/supper.js'
test('room recovery affects dinner, debits once and leaves the check-in ledger intact',()=>{
  const s=E.fresh()
  assert(C.build(s,0,false,E))
  E.advance(s)
  for(const n of [1,2,0,3,1])assert(Desk.play(s,0,n,E))
  const no=Desk.visitEvents(s.bays[0],s.day,0)[0].room.no, before=s.cash
  assert.equal(snapshot(s).guests[0].stars,3)
  assert(Desk.recover(s,0,no,E))
  assert(!Desk.recover(s,0,no,E))
  assert.equal(s.cash,before-1200)
  assert.equal(snapshot(s).guests[0].stars,5)
  assert(E.validSave(s))
  s.bays[0].shift.recovery='000'
  assert(!E.validSave(s))
})

test('operator answers with two signable offers, no side effects or fee spoofing',()=>{
  const s=E.fresh(),o={...R.opening,deposit:80,fee:-2}
  const before=JSON.stringify(s)
  assert(!R.accept(s,o))
  const offers=R.counters(s,o)
  assert.deepEqual(offers.map(x=>[x.c.deposit,x.c.eb]),[[80,20],[50,15]])
  assert(offers[1].c.net>offers[0].c.net)
  assert(offers[0].c.advance>offers[1].c.advance)
  assert(!R.accept(s,{...R.opening,fee:50}))
  assert.equal(JSON.stringify(s),before)
  for(const {draft,c} of offers){
    const copy=JSON.parse(before)
    assert(R.accept(copy,draft))
    assert.deepEqual(copy.contracts[0],c)
    assert(E.validSave(copy))
    assert.deepEqual(R.counters(copy,o),[])
  }
})
test('commission affects locked room price, 14 day remittances reconcile after expiry',()=>{
 const s=E.fresh(),o={...R.opening,eb:15,lag:14}
 const c=R.negotiate(s,{...o,fee:-2}).c
 assert(c.net>R.negotiate(s,{...o,fee:2}).c.net)
 assert(R.accept(s,{...o,fee:-2}))
 let cash=c.advance
 for(let i=0;i<42;i++){
   const q=E.quote(s)
   cash+=q.deal-q.offset-q.deferred+q.collection
   E.advance(s)
   assert(E.validSave(s))
 }
 assert.equal(cash,c.amount)
 assert.equal(s.bills.length,0)
})
