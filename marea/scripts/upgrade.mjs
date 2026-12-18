// Pass an extracted beta 2 marea directory with its dependencies available.
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as E from '../src/engine.js'
import * as Stay from '../src/stays.js'
import * as R from '../src/revenue.js'
import {parseCareer} from '../src/vault.js'
import assert from 'node:assert/strict'
const old=await import(pathToFileURL(resolve(process.argv[2],'src/engine.js')))
const oldR=await import(pathToFileURL(resolve(process.argv[2],'src/revenue.js')))
let n=0
for(const age of [0,1,7,14,27,28,31,60]){
 const v=old.fresh()
 v.receipts=['mock-product-delivery-001']
 assert(oldR.accept(v,oldR.opening))
 for(let k=0;k<age;k++)old.advance(v)
 assert(old.validSave(v))
 const migrated=parseCareer(JSON.stringify(v))
 assert.deepEqual(migrated,v)
 Stay.checkIn(migrated,0,E)
 for(let k=0;k<42;k++){
  if(k===29)R.accept(migrated,{...R.opening,flex:2,lag:14})
  E.advance(migrated)
  assert(E.validSave(migrated))
  assert.deepEqual(migrated.receipts,v.receipts)
 }
 n++
}
console.log(n,'beta 2 imports continued 42 days each and retained mock receipt')
