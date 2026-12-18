import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as Stay from '../src/stays.js'
import * as V from '../src/rituals.js'
import {serviceCast} from '../src/staff.js'

function checkin(){
 const s=E.fresh()
 assert(Stay.checkIn(s,0,E))
 return s
}
test('service sale is locked, survives reload and posts exactly once',()=>{
 const s=checkin()
 assert(V.reserve(s,504,0))
 assert(!V.reserve(s,504,1))
 assert.equal(s.cash,1250000)
 const saved=JSON.parse(JSON.stringify(s))
 assert(E.validSave(saved))
 saved.level[1]=2
 const base=structuredClone(saved)
 delete base.stays[0].visit
 assert.equal(E.quote(saved,s.day+1).visits.net,0)
 assert.equal(E.quote(saved).gop-E.quote(base).gop,870)
 E.advance(saved);E.advance(base)
 assert.equal(saved.cash-base.cash,870)
 assert.equal(E.quote(saved).visits.net,0)
 assert(E.validSave(saved))
})
test('complimentary service counts once across the stay and respects capacity',()=>{
 const s=checkin()
 s.staff[2]=1
 assert(!V.reserve(s,504,0))
 s.staff[2]=5
 for(const zone of [1,2,3]){
   assert(V.reserve(s,504,1))
   assert.equal(s.stays[0].visit.zone,zone)
   assert(E.quote(s).visits.net<0)
   const q=E.quote(s)
   E.advance(s)
   assert(E.validSave(s))
   if(zone===3)assert.equal(s.reviews[0].stars,4+Number(q.satisfaction>=9)-Number(q.crew.eff<.85))
 }
 assert(!V.reserve(s,504,0))
})
test('closed pool reroutes a family, rejects duplicate venue and corrupt service',()=>{
 const s=checkin()
 E.advance(s)
 assert(Stay.checkIn(s,0,E))
 const no=s.stays[1].no
 s.pool=0
 assert(V.reserve(s,no,0))
 assert.equal(s.stays[1].visit.zone,1)
 for(const v of [null,{zone:1,level:4,gift:true},{zone:1,level:0,gift:1},{zone:2,level:0,gift:true}]){
   const copy=structuredClone(s)
   copy.stays[1].visit=v
   assert(!E.validSave(copy))
 }
 E.advance(s)
 assert(V.reserve(s,504,0))
 assert(!V.reserve(s,no,0))
})
test('crew and visitor scene obeys device limit and moves staff between stops',()=>{
 const f={places:V.venues,pool:1,occupied:33,team:[3,5,5,2],visits:[{id:0,visit:{zone:1}}]}
 const cast=(t,limit)=>serviceCast(f,t,-4,limit)
 assert(cast(0,5).length<=5)
 assert.equal(cast(0,10).filter(p=>p.seated).length,4)
 assert(cast(10,10).find(p=>p.tray).z<cast(0,10).find(p=>p.tray).z)
})
