import test from 'node:test'
import assert from 'node:assert/strict'
import * as E from '../src/engine.js'
import * as C from '../src/coast.js'
import * as D from '../src/district.js'
import {height,resize,swap,extensionWork} from '../src/storeys.js'
import {wings} from '../src/floors.js'
import {choices} from '../src/architect.js'
import {building} from '../src/city-hotel.js'

test('Legacy plans keep two floors. Moves transfer the height, not the foundation.',()=>{
 const p=C.preset(0)
 assert.equal(height(p,6),2)
 assert(!resize(p,6,6))
 assert(resize(p,6,3))
 const moved=C.copy(p)
 const j=p.cells.indexOf(1)
 swap(moved,6,j)
 assert.equal(height(moved,j),3)
 assert.equal(height(p,6),3)
 assert.equal(extensionWork(moved,p),74000+8500)
 assert(C.planOK(moved))
 for(const value of [NaN,-1,4,0.5,null]){
   moved.extraFloors[j]=value
   assert(!C.planOK(moved))
 }
 moved.extraFloors[j]=1
 moved.extraFloors[6]=1
 assert(!C.planOK(moved))
})
test('Four price forecasts leave the save untouched and the top suite is reachable',()=>{
 const s=E.fresh(),p=C.preset(4)
 assert(C.edit(s,0,p))
 const before=structuredClone(s)
 const options=choices(s,0,C.get(s,0),0)
 assert.deepEqual(options.map(x=>x.d.rooms),[30,33,36,39])
 assert.equal(options[2].q.total,1732000)
 assert(options.every(x=>Number.isFinite(x.run.net)))
 assert(!C.build(s,0,false,E))
 assert.deepEqual(s,before)
 resize(p,0,5)
 const rooms=wings(p).filter(f=>!f.office).flatMap(f=>f.places)
 assert.equal(new Set(rooms).size,39)
 assert(rooms.includes('143'))
})
test('One extra floor is billed once, persists and settles only when open',()=>{
 const s=E.fresh(),p=C.preset(0)
 resize(p,6,3)
 C.edit(s,0,p)
 assert.equal(C.price(s,0).total,1167000)
 assert(C.build(s,0,false,E))
 assert(!C.build(s,0,false,E))
 assert.equal(s.cash,83000)
 assert.equal(E.quote(s).coast,0)
 for(let day=0;day<4&&!C.opened(s,0);day++)E.advance(s)
 const b=C.get(s,0)
 assert.equal(E.quote(s).coast,C.operate(s,0,b.live,b.rate,E.market(s)).net)
 assert(E.validSave(JSON.parse(JSON.stringify(s))))
})
test('City directories match sold nights at all rates without posting to cash',()=>{
 const s=E.fresh()
 s.cash=5000000
 for(let i=0;i<3;i++){
   assert(D.transact(s,5+i,'bid',3,E))
   assert(D.transact(s,5+i,'build',i,E))
   assert.equal(building(s,i),undefined)
 }
 for(let day=0;day<6;day++)E.advance(s)
 const cash=s.cash
 for(let i=0;i<3;i++)for(const k of [2,0,1]){
   assert(D.transact(s,5+i,'rate',k,E))
   const {rooms,q}=building(s,i)
   assert.equal(new Set(rooms.map(r=>r.no)).size,[10,20,32][i])
   assert.equal(rooms.filter(r=>r.occupied).length,q.sold)
   assert.deepEqual(q,D.lotQuote(s,i,E.market(s)))
   assert.equal(s.cash,cash)
   assert(E.validSave(s))
 }
})
