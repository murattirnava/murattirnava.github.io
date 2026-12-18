import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as Stay from '../src/stays.js'
import * as Flex from '../src/allotment.js'
import * as Life from '../src/life.js'
import * as R from '../src/revenue.js'
import * as C from '../src/coast.js'
import {snapshot} from '../src/supper.js'
import {roomBook} from '../src/house.js'
import {createRun} from '../src/voyage.js'
import {roam,tickDrive} from '../src/streets.js'
import {vault} from '../src/vault.js'
const copy=s=>JSON.parse(JSON.stringify(s))
test('beta career migrates, direct stay locks rate in room 504 and joins service',()=>{
 const s=E.fresh(),cash=s.cash
 s.receipts=['prior']
 assert(Stay.checkIn(s,0,E))
 assert(!Stay.checkIn(s,1,E))
 assert.equal(s.cash,cash)
 s.rates[1]=16000
 assert(Stay.service(s,504,false,E))
 assert(!Stay.service(s,504,false,E))
 assert.equal(snapshot(s).guests[0].room,504)
 assert.equal(snapshot(s).guests[0].stars,5)
 for(let i=0;i<3;i++){
  const q=E.quote(s)
  assert.equal(q.confirmed,6800)
  const rooms=roomBook(s,q)
  assert.equal(rooms.find(r=>r.no==='504').stay.id,0)
  assert.equal(rooms.filter(r=>r.occupied).length,q.count)
  assert(E.validSave(copy(s)))
  E.advance(s)
 }
 assert.equal(s.reviews.length,1)
 assert.equal(E.quote(s).confirmed,0)
 assert(roomBook(s,E.quote(s)).find(r=>r.no==='504').dirty)
 assert(Stay.service(s,504,true,E))
 assert(!Stay.service(s,504,true,E))
 assert.deepEqual(s.receipts,['prior'])
})
test('every release and maturity, no duplicate money even after mandate expires',()=>{
 for(const release of Flex.releases) for(const lag of Flex.lags){
  const s=E.fresh(),o={...R.opening,release,flex:6,lag}
  assert(R.accept(s,o))
  const c=s.contracts[0]
  let received=c.advance,earned=0
  for(let i=0;i<42;i++){
   E.choose(s,2)
   const q=E.quote(s)
   if(i<=release)assert(!q.pickup)
   if(i===release+1)assert(q.pickup>0)
   received+=q.deal-q.offset-q.deferred+q.collection
   earned+=q.deal
   const cash=s.cash-s.ledger.reduce((v,x)=>v+x[1],0)
   const r=E.advance(s)
   assert.equal(r.q.flow,q.flow)
   assert.equal(s.cash-cash,r.flow)
   assert(E.validSave(copy(s)))
  }
  assert.equal(received,earned)
  assert(earned>c.amount)
  assert.equal(s.bills?.length||0,0)
 }
})
test('stop sale leaves committed nights intact and does not consume additional inventory',()=>{
 const s=E.fresh()
 R.accept(s,{...R.opening,flex:4,release:2})
 E.advance(s)
 const confirmed=s.contracts[0].pickups[2]
 assert(confirmed>0)
 assert(Flex.toggle(s))
 E.advance(s)
 assert.equal(s.contracts[0].pickups[1],confirmed)
 assert.equal(s.contracts[0].pickups[2],0)
 assert(Flex.toggle(s))
 E.advance(s)
 assert.equal(E.quote(s).pickup,confirmed)
 assert(s.contracts[0].pickups[2]>0)
})
test('365 closings, competing channels, locked stays and housekeeping share inventory',()=>{
 const s=E.fresh()
 for(let i=0;i<365;i++){
  if(i%28===0)R.accept(s,{...R.opening,flex:6,lag:14,release:2})
  E.sign(s,0)
  s.rates=i%7===0?[1500,3200,4200]:[4700,6800,10800]
  if(i%3===0)for(const d of Stay.turnover(s))Stay.service(s,d.no,true,E)
  const options=Stay.offers(s,E.quote(s))
  const j=options.findLastIndex(a=>a.ok)
  if(j>=0)assert(Stay.checkIn(s,j,E))
  const q=E.quote(s),rooms=roomBook(s,q)
  assert.equal(rooms.filter(r=>r.occupied).length,q.count)
  assert.equal(rooms.filter(r=>r.agency).length,q.guaranteed)
  assert.equal(rooms.filter(r=>r.dirty&&r.occupied).length,0)
  assert.equal(q.revenue,q.deal+q.individual)
  if(s.condition<72)E.purchase(s,'care')
  E.advance(s)
  assert(E.validSave(copy(s)),'day '+s.day)
 }
})
test('accelerated works debit once, opening and holding cut real costs',()=>{
 const s=E.fresh()
 s.cash=10000000
 const p=C.preset(2)
 p.cells=[1,2,2,2,2,2,2,2,2]
 assert(C.edit(s,0,p))
 const a=C.feasibility(s,0,E)
 assert.equal(new Set(a.forecasts.map(v=>v.net)).size,3)
 assert(C.build(s,0,false,E))
 const before=s.cash
 assert(C.accelerate(s,0,E))
 assert.equal(s.cash,before-45000)
 assert(C.accelerate(s,0,E))
 assert(!C.accelerate(s,0,E))
 assert(!Life.incorporate(s,E))
 E.advance(s)
 E.purchase(s,'buy',0)
 s.green=14
 const cost=E.quote(s).serviceCost,net=E.branchQuote(s,0).profit
 assert(Life.incorporate(s,E))
 assert(!Life.incorporate(s,E))
 assert(E.quote(s).serviceCost<cost&&E.branchQuote(s,0).profit>net)
 assert(E.validSave(s))
})
test('personal wallet, dividend, car physics and vessel selection persist independently',()=>{
 const s=E.fresh(),cash=s.cash
 assert(Life.trade(s,0,E))
 assert(!Life.trade(s,1,E))
 assert.equal(s.cash,cash)
 const a=roam(0,1),b=roam(0,1)
 tickDrive(a,true,false,.2,true)
 tickDrive(b,true,false,.2)
 assert(a.speed>b.speed)
 for(let i=0;i<7;i++)E.advance(s)
 const sum=Life.dividend(s),total=s.cash+s.personal.balance
 assert(sum>0&&Life.trade(s,3,E))
 assert(!Life.trade(s,3,E))
 assert.equal(total,s.cash+s.personal.balance)
 s.personal.balance=900000
 assert(Life.trade(s,1,E)&&Life.trade(s,6,E)&&Life.trade(s,2,E))
 assert.equal(createRun(s,0,E.quote(s)).yacht.name,'Ada 42')
 assert(E.validSave(copy(s)))
})
test('rival insolvency reopens a listing, invalid combined records cannot overwrite a good slot',()=>{
 const s=E.fresh()
 for(let i=0;i<6;i++)E.advance(s)
 const id=Object.keys(s.owners)[0],owner=s.owners[id]
 s.groups[owner].cash=-1e9
 E.advance(s)
 assert.equal(s.groups[owner].failed,7)
 assert.equal(s.owners[id],undefined)
 const m=new Map(),db={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}
 const v=vault(db,'key')
 v.load();v.write(s)
 for(const partial of [{bills:[null]},{groups:[false]},{stays:[{}]},{personal:{balance:-1}},{holding:99}]){
   assert.throws(()=>v.write({...s,...partial}))
   assert.deepEqual(v.load(),s)
 }
})

import * as Tours from '../src/outings.js'
test('all ten excursions lock one deposit and settle once',()=>{
 for(let i=0;i<10;i++){
  const s=E.fresh()
  s.day=i+1
  const cash=s.cash
  assert(Tours.reserve(s,i,E))
  assert(!Tours.reserve(s,i,E))
  assert.equal(cash-s.cash,s.outing.bus)
  assert(E.validSave(s))
  E.advance(s)
  assert(E.validSave(s))
  const base=copy(s)
  delete base.outing
  const v=E.quote(s),b=E.quote(base)
  assert.equal(v.profit-b.profit,v.outing.net)
  assert.equal(v.flow-b.flow,v.outing.net+v.outing.bus)
  E.advance(s)
  assert(!s.outing)
  assert(E.validSave(s))
 }
})
