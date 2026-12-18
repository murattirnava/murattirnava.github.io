// One private afternoon service per stay per day. The dinner simulation is separate.
export const venues=['Mutfak','Restoran','Spa','Havuz']
export const services=[null,
  {name:'Ege tadımı',fee:1480,cost:610,upgrade:1,team:2},
  {name:'Zeytinyağı masajı',fee:2350,cost:1020,upgrade:3,team:3},
  {name:'Havuz başı cabana',fee:1960,cost:740,upgrade:2,team:3}]
const interests=[[1,2,3],[3,1],[2,1],[3,2,1,2],[2,3],[1,2,3]]
export function destination(a,day,pool){
  const i=interests[a.id][day-a.start]
  return i===3&&!pool?1:i
}
function price(i,level,gift){
  const p=services[i]
  const fee=gift?0:p.fee+level*260,cost=p.cost+level*80
  return {...p,fee,cost,net:fee-cost}
}
export function offer(s,a,gift){
  const i=destination(a,s.day,s.pool),p=services[i],level=s.level[p.upgrade]
  const reason=a.visit?'Planlandı':s.stays.some(g=>g.visit?.zone===i)?'Seans dolu':
    s.staff[p.team]<2?'En az iki çalışan gerekli':''
  return {...price(i,level,gift),i,level,reason}
}
export function reserve(s,no,gift){
  const a=s.stays?.find(g=>g.no===no&&g.start<=s.day&&g.end>s.day)
  if(!a||s.away||s.over||![0,1].includes(gift))return false
  const p=offer(s,a,gift)
  if(p.reason||s.cash<totals(s,s.day).cost+p.cost)return false
  a.visit={zone:p.i,level:p.level,gift:!!gift}
  return true
}
export function totals(s,day){
  let fee=0,cost=0,count=0
  if(day===s.day&&s.stays)for(const {visit:v} of s.stays)if(v){
    const p=price(v.zone,v.level,v.gift)
    fee+=p.fee;cost+=p.cost;count++
  }
  return {fee,cost,count,net:fee-cost}
}
export function close(s,q,E){
  if(!q.visits.count)return
  for(const a of s.stays)if(a.visit){
    if(a.visit.gift)a.hosted=true
    delete a.visit
  }
  E.note(s,'Kıyı programı · '+q.visits.count+' seans · net '+E.money(q.visits.net))
}
export function valid(s){
  const zones=new Set()
  for(const a of s.stays||[]){
    if(a.hosted!==undefined&&(a.hosted!==true||a.start>=s.day))return false
    if(a.visit===undefined)continue
    const v=a.visit
    if(!Array.isArray(s.level)||!v||(v.zone===3&&!s.pool)||a.end<=s.day||typeof v.gift!=='boolean'||!Number.isInteger(v.level)||v.level<0||
      ![1,2,3].includes(v.zone)||v.level>s.level[services[v.zone].upgrade]||
      ![destination(a,s.day,true),destination(a,s.day,false)].includes(v.zone)||zones.has(v.zone))return false
    zones.add(v.zone)
  }
  return true
}
