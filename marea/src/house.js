// The physical room book is a projection of today's quote, never another source of accommodation income.
import * as Stay from './stays.js'
import { rooms as vipRooms, table, cast } from './night.js'

const blocks = [
  [0,0,0,0,0,0], [0,0,0,0,0,0], [0,0,0,0,0,1],
  [0,0,0,0,1,1], [2,1,1,1,1,1], [0,1,1,2,2,2],
]
const expansion = [0,0,0,0,0,0,1,1,1,2]
export function roomBook(s,q) {
  const stock=blocks.concat(Array.from({length:s.level[0]},()=>expansion))
  const rooms=stock.flatMap((types,k)=>types.map((type,i)=>({
    no:String((k+1)*100+i+1),level:k+1,type,occupied:false
  })))
  const desk=table(s)
  // A confirmed room assignment has priority over today's unassigned sales projection.
  const sold=q.sold.slice()
  let guaranteed=q.guaranteed
  function fill(r,source,agent=false) {
    r.occupied=true
    r.billed=source
    r.agency=agent
    if(agent)guaranteed--
    else sold[source]--
  }
  for(const a of Stay.active(s)){
    const r=rooms.find(x=>x.no===String(a.no))
    fill(r,r.type)
    r.stay=a
  }
  for(const a of Stay.turnover(s)) rooms.find(x=>x.no===String(a.no)).dirty=true
  for(const entry of desk) {
    const r=rooms.find(x=>x.no===String(vipRooms[entry.room].no))
    const source=sold[r.type]>0?r.type:sold.findIndex(n=>n>0)
    if(source<0&&!guaranteed)continue
    fill(r,Math.max(0,source),source<0)
    r.visitor=entry.id
  }
  const free=rooms.filter(r=>!r.occupied&&!r.dirty)
  // Assign the remaining quota first. Never displace a confirmed VIP or duplicate an occupied room.
  for(const r of free) if(!r.type && guaranteed)fill(r,0,true)
  for(const r of free) if(!r.occupied&&sold[r.type])fill(r,r.type)
  for(const r of free) {
    if(r.occupied)continue
    if(guaranteed)fill(r,0,true)
    else {
      const source=sold.findIndex(n=>n>0)
      if(source>=0)fill(r,source)
    }
  }
  return rooms
}
export function hotel(s,q) {
  const rooms=roomBook(s,q)
  const levels=[
    {main:true,slot:-1,level:0,name:'Marea • Lobi',office:true,places:['Satış müdürü','Resepsiyon','Genel müdür']},
    {main:true,slot:-2,level:-1,name:'Yönetim',office:true,admin:true,places:['Muhasebe','Toplantı','İnsan kaynakları']},
  ]
  for(let k=1;k<=6+s.level[0];k++){
    const wing=rooms.filter(r=>r.level===k)
    const size=wing.length===6?3:5
    for(let j=0;j<2;j++){
      const units=wing.slice(j*size,(j+1)*size)
      levels.push({main:true,slot:levels.length,level:k,name:(k>6?'Sahil':'Marea')+' • '+(j?'Batı':'Doğu'),
        units,places:units.map(r=>r.no)})
    }
  }
  return {rooms,levels}
}
export const extras=[
  {name:'Gün doğumu yelkeni',cost:1650,base:3900,party:'Balayı çifti',note:'Yarın ilk ışıkta denizde yalnız olabileceğimiz bir şey arıyoruz.'},
  {name:'İskelede tadım menüsü',cost:1150,base:3100,party:'Gurme gezginler',note:'Ayrılmadan Ege mutfağını denemek istiyoruz. Akşamımız boş.'},
  {name:'Özel transfer',cost:820,base:1900,party:'İş seyahati',note:'Uçağımız sabah altıda. Bavullarla birlikte doğrudan terminale geçmeliyiz.'}
]
export function request(s,rooms) {
  if(s.concierge?.day===s.day)return
  const list=rooms.filter(r=>r.occupied)
  if(!list.length)return
  const r=list.find(r=>r.visitor!==undefined)||list[(s.day*17+5)%list.length]
  const item=(s.day-1+Number(r.type))%3
  const x=extras[item]
  return {r,item,guest:r.stay?Stay.profiles[r.stay.id][0]:r.visitor!==undefined?cast[r.visitor].name:x.party,
    note:x.note,budget:x.base+300*r.type+Math.round(Math.max(0,s.rating-8)*500)}
}
export function offer(s,choice,price,E) {
  if(s.over || s.away || !Number.isInteger(choice) || !extras[choice] || ![0,1,2].includes(price))return
  const task=request(s,roomBook(s,E.quote(s)))
  if(!task)return
  const x=extras[choice], charge=price===0?0:x.base+(price===2?750:0)
  if(s.cash<x.cost)return
  const liked=task.item===choice, accepted=liked&&charge<=task.budget
  const delta=accepted?charge-x.cost:0
  if(accepted){
    E.book(s,x.name+' · '+task.r.no,delta)
    s.rating=E.clamp(s.rating+(price===0 ? .05 : .01),4,10)
  }
  const reason=!liked?'İstekle eşleşmedi':!accepted?'Bütçeyi aştı':!price?'İkram kabul edildi':'Satış tamamlandı'
  s.concierge={day:s.day,no:task.r.no,choice,price,accepted}
  E.note(s,task.guest+' · '+x.name+' · '+reason+' · '+E.money(delta))
  return {reason,delta}
}
export function validRequest(s) {
  const r=s.concierge
  if(r===undefined)return true
  return !!r && Number.isSafeInteger(r.day) && r.day>=1 && r.day<=s.day &&
    typeof r.no==='string' && /^[1-9](0[1-9]|10)$/.test(r.no) &&
    [0,1,2].includes(r.choice) && [0,1,2].includes(r.price) && typeof r.accepted==='boolean'
}
