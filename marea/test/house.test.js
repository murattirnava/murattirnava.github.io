import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as H from '../src/house.js'
import * as R from '../src/revenue.js'
import * as N from '../src/night.js'
test('All 36 to 66 rooms reflect category sales and wholesale inventory across a year',()=>{
  const s=E.fresh()
  assert(R.accept(s,R.opening))
  for(let day=1;day<=365;day++){
    for(let i=0;i<=3;i++){
      s.level[0]=i
      const q=E.quote(s),{rooms,levels}=H.hotel(s,q)
      assert.equal(new Set(rooms.map(r=>r.no)).size,q.rooms)
      assert.deepEqual(levels.slice(2).flatMap(f=>f.places),rooms.map(r=>r.no))
      assert.equal(rooms.filter(r=>r.occupied).length,q.count)
      assert.equal(rooms.filter(r=>r.agency).length,q.guaranteed)
      for(let j=0;j<3;j++) {
        assert.equal(rooms.filter(r=>r.type===j).length,q.inv[j])
        assert.equal(rooms.filter(r=>r.billed===j&&!r.agency).length,q.sold[j])
      }
    }
    E.advance(s)
  }
})
test('Desk assignment appears in the same room without adding any room revenue',()=>{
  const s=E.fresh()
  N.serve(s,N.lineup(s)[0],2,1,E)
  const before=structuredClone(s)
  const q=E.quote(s),rooms=H.roomBook(s,q)
  assert.equal(rooms.find(r=>r.no==='203').visitor,N.lineup(s)[0])
  assert.equal(rooms.filter(r=>r.occupied).length,q.count)
  assert.deepEqual(s,before)
})
test('A unique daily guest request handles rejection, complimentary service, successful upsell and recovery',()=>{
  for(const [index,price,net] of [[0,1,0],[1,0,-1150],[1,1,1950],[1,2,0]]){
    const s=E.fresh(),cash=s.cash
    assert.equal(H.offer(s,index,price,E).delta,net)
    assert.equal(s.cash,cash+net)
    const copy=JSON.parse(JSON.stringify(s))
    assert(E.validSave(copy))
    assert(!H.offer(copy,index,price,E))
    assert(!E.validSave({...copy,concierge:{...copy.concierge,no:'00'}}))
    E.advance(copy)
    assert(H.request(copy,H.roomBook(copy,E.quote(copy))))
  }
})
