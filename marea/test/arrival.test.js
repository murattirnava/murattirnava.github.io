import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as D from '../src/district.js'
import {practice} from '../src/arrivals.js'
import {profile,numberFor,category} from '../src/city-keys.js'
import {building} from '../src/city-hotel.js'
import {parseCareer} from '../src/vault.js'

const register=s=>D.register(s,0,E.market(s))
const admit=(s,id=700,slot=31,paid=true)=>D.checkIn(s,0,E.market(s),id,slot,paid)
test('Beta 6 open lots start without keys. Admissions reserve a guest, a room and a tariff once',()=>{
 const s=practice(),cash=s.cash
 assert.equal(s.city.plots[0].keys,undefined)
 const copy=parseCareer(JSON.stringify(s))
 assert.deepEqual(copy,s)
 const old=register(s)
 assert(admit(s))
 assert(!admit(s,700,30,false))
 assert(!admit(s,701,31,false))
 assert(!admit(s,701,25,true))
 assert(!admit(s,701,32,false))
 assert(!admit(s,899,0,false))
 assert.equal(s.cash,cash)
 assert.equal(register(s).gross-old.gross,900)
 assert.equal(register(s).quote.profit-old.quote.profit,738)
 assert.equal(s.city.net,0)
 assert.equal(register(s).fixed[0].rate,6573)
 assert.deepEqual(parseCareer(JSON.stringify(s)),s)
})
test('Three room nights post exactly once despite repricing, restart and discharge',()=>{
 let s=practice()
 assert(admit(s))
 for(let k=0;k<3;k++){
   assert(D.transact(s,5,'rate',k===0?2:0,E))
   E.choose(s,2)
   s=parseCareer(JSON.stringify(s))
   const r=register(s),guest=r.fixed.find(x=>x.id===700)
   assert.equal(guest.rate,6573)
   assert.equal(guest.slot,31)
   assert.equal(building(s,0).rooms[31].guest,700)
   const net=s.city.net
   const result=E.advance(s)
   assert.equal(s.city.net-net,r.quote.profit)
   assert.equal(result.q.district,r.quote.profit)
   assert.equal(s.city.plots[0].lastNight.extra,900)
   assert(E.validSave(s))
 }
 assert(!register(s).fixed.some(k=>k.id===700))
 assert(register(s).available.includes(31))
 E.advance(s)
 assert.equal(s.city.plots[0].lastNight.extra,0)
})
test('No eviction when booked occupancy exceeds fresh demand and no mutation during forecasting',()=>{
 const s=practice()
 D.transact(s,5,'rate',0,E)
 const all=register(s).waiting
 for(const k of all)assert(admit(s,k.id,k.slot,false))
 D.transact(s,5,'rate',2,E)
 const before=structuredClone(s)
 const r=register(s)
 assert.equal(r.fixed.length,all.length)
 assert.equal(r.waiting.length,0)
 assert.equal(r.quote.sold,all.length)
 assert.equal(r.gross,all.length*4652)
 E.forecast(s)
 assert.deepEqual(s,before)
})
test('Reject duplicate, stale, over-budget and malformed checked-in records',()=>{
 const s=practice()
 admit(s)
 for(const diff of [{id:800},{id:699},{id:701},{slot:32},{slot:0},{slot:-1},{band:3},{paidUpgrade:1}]){
   const v=structuredClone(s)
   Object.assign(v.city.plots[0].keys[0],diff)
   assert(!E.validSave(v))
 }
 s.city.plots[0].keys.push({...s.city.plots[0].keys[0]})
 assert(!E.validSave(s))
})
test('A year at three properties, spontaneous arrivals, upgrades, turnover and room directories',()=>{
 const s=E.fresh()
 s.cash=8000000
 for(let i=0;i<3;i++){
   D.transact(s,i+5,'bid',3,E)
   D.transact(s,i+5,'build',i,E)
 }
 for(let d=0;d<365;d++){
   for(let i=0;i<3;i++){
     const m=E.market(s),r=D.register(s,i,m)
     if(!r)continue
     const b=building(s,i)
     b.rooms.forEach((room,j)=>{
       assert.equal(room.no,numberFor(j))
       assert.equal(room.type,category(j,b.q.rooms))
     })
     const all=r.fixed.concat(r.waiting)
     assert.equal(new Set(all.map(x=>x.slot)).size,r.quote.sold)
     assert.equal(new Set(all.map(x=>x.id)).size,r.quote.sold)
     assert(all.every(x=>profile(x.id,i).leave>s.day))
     if(r.waiting.length){
       assert(D.checkIn(s,i,m,r.waiting[0].id,r.available[0]))
     }
   }
   const net=s.city.net
   const {q}=E.advance(s)
   assert.equal(s.city.net-net,q.district)
   if(d%14===0)assert(E.validSave(s))
 }
 assert(E.validSave(s))
})
