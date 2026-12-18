// Optional long run for the three city properties. No browser or saved career required.
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as D from '../src/district.js'
import {accept,opening} from '../src/revenue.js'
import {practice} from '../src/arrivals.js'
import {parseCareer} from '../src/vault.js'

function threeNights(slot){
  const s=practice()
  assert(D.checkIn(s,0,E.market(s),700,slot,slot!==0))
  for(let night=0;night<3;night++){
    E.choose(s,2)
    E.advance(s)
  }
  return s.city.net
}
const standard=threeNights(0),deluxe=threeNights(5),suite=threeNights(31)
assert.equal(deluxe-standard,1107)
assert.equal(suite-standard,2214)
console.log({standard,deluxe,suite})

let s=E.fresh()
s.auto=true
s.cash=5200000
for(let i=0;i<3;i++){
  assert(D.transact(s,5+i,'bid',3,E))
  assert(D.transact(s,5+i,'build',i,E))
}
let nights=0,keys=0,maxBytes=0
for(let year=1;year<=30;year++){
  const boundary=Date.UTC(2027+year,5,1)
  while(+E.date(s.day)<boundary){
    if(s.day%28===1)accept(s,opening)
    if(s.condition<74)E.purchase(s,'care')
    if(s.morale<55)E.purchase(s,'rest')
    const net=s.city.net
    const market=E.market(s)
    for(let j=0;j<3;j++){
      const r=D.register(s,j,market)
      if(!r)continue
      const guest=r.waiting[0]
      if(guest){
        assert(D.checkIn(s,j,market,guest.id,r.available[0]))
        keys++
      }
      assert(r.quote.sold<=r.quote.rooms)
    }
    const {q}=E.advance(s)
    assert.equal(s.city.net-net,q.district)
    assert(q.count>=0 && q.count<=q.rooms && Math.min(...q.sold)>=0)
    assert(!s.over && Number.isSafeInteger(s.cash))
    assert(s.history.length<=365 && s.notes.length<=40)
    nights++
    if(nights%28===0){
      const json=JSON.stringify(s)
      maxBytes=Math.max(maxBytes,Buffer.byteLength(json))
      s=parseCareer(json)
      assert(s)
    }
  }
  if([1,5,10,30].includes(year)){
    assert(E.validSave(s))
    console.log({year,nights,keys,maxBytes})
  }
}
