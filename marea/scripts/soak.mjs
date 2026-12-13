import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import {accept,opening} from '../src/revenue.js'
const s=E.fresh()
s.auto=true
let nights=0
for(let year=1;year<=30;year++) {
  const boundary=Date.UTC(2027+year,5,1)
  while(+E.date(s.day)<boundary) {
    if(s.day%28===1) accept(s,opening)
    if(s.condition<74) E.purchase(s,'care')
    if(s.morale<55) E.purchase(s,'rest')
    const {q}=E.advance(s)
    assert(q.count>=0 && q.count<=q.rooms && Math.min(...q.sold)>=0)
    assert(!s.over && Number.isSafeInteger(s.cash))
    assert(s.history.length<=365 && s.notes.length<=40)
    if(s.day%28===1) assert(E.validSave(JSON.parse(JSON.stringify(s))))
    nights++
  }
  if([1,5,10,30].includes(year)) {
    assert(E.validSave(JSON.parse(JSON.stringify(s))))
    console.log({year,nights,cash:s.cash,bytes:Buffer.byteLength(JSON.stringify(s))})
  }
}
