import {quotas,releases,lags} from './allotment.js'
import * as E from './engine.js'
import * as S from './season.js'

export const shifts=[-20,-10,0,10,20,30]
export const horizon=[7,30,90]
export function forecast(s, days, shift) {
  const plan={...s.season?.plan}
  const sim={...s, season:{...s.season,plan}}
  // A partial season would hide defaults used by other engines.
  if(!s.season) { delete sim.season; Object.assign(S.start(sim).plan,plan) }
  const rows=[]
  for(let i=0;i<days;i++) {
    const d=s.day+i
    if(i<14 && shifts.includes(shift)) sim.season.plan[d]=shift
    const q=E.quote(sim,d)
    rows.push({day:d,occ:q.occ,adr:q.adr,gop:q.gop,revpar:q.revpar,trevpar:q.trevpar,goppar:q.goppar,
      guaranteed:q.guaranteed,rival:Math.round(q.m.index*4600),rate:q.rates[0],fest:q.m.fest})
  }
  return {rows,gop:E.sum(rows.map(x=>x.gop)),occ:E.sum(rows.map(x=>x.occ))/days}
}
export function advice(s,days=90) {
  const base=forecast(s,days)
  const span=Math.min(days,14)
  const before=E.sum(base.rows.slice(0,span).map(x=>x.gop))
  const choices=shifts.map(shift=>{
    const f=forecast(s,span,shift)
    return {shift,delta:f.gop-before,occ:f.occ}
  })
  const best=choices.reduce((a,b)=>a.delta>=b.delta?a:b)
  return {...base,choices,best,span}
}
export function apply(s,days,shift) {
  if(!horizon.includes(days)||!shifts.includes(shift)||s.over) return false
  for(let i=0;i<Math.min(14,days);i++) S.schedule(s,s.day+i,shift)
  return true
}

// One operator mandate at a time. Exclusivity concerns wholesale only.
export const terms={rooms:[6,10,16],deposit:[20,50,80],eb:[5,10,15,20],exclusive:[0,1]}
export const opening={rooms:10,deposit:50,eb:10,exclusive:0}
export function negotiate(s,o) {
  if(!Object.keys(terms).every(k=>terms[k].includes(o?.[k]))) return
  const i=Math.floor((s.day-1)/7)%6,agent=E.agencies[i],trust=s.season?.trust[i]||0
  const {rooms:q,deposit,eb,exclusive}=o,n=28
  const rack=Math.round(E.sum(Array.from({length:n},(_,j)=>E.recommended(s,s.day+j)[0]))/n/50)*50
  const {flex=0,release=5,lag=0}=o
  if(!quotas.includes(flex)||!releases.includes(release)||!lags.includes(lag))return
  const commission=(exclusive?16:13)-lag/7
  const target=280
  const kickback=q*n>=target ? 3 : 0
  const net=Math.round(rack*(100-eb)/100*(100-commission-kickback)/100)
  const advance=Math.floor(net*q*deposit/100)*n
  const amount=q*n*net
  const need=10+(deposit-50)/6+(q>10?4:0)-(exclusive?5:0)-Math.floor(trust/3)
  const reason=s.over?'Kariyer kapalı':s.contracts.some(c=>c.mandate)?'Aktif dönem var':
    exclusive && s.contracts.length?'Önce diğer kontratlar sona ermeli':
    E.free(s,n)<q?'Ortak kontenjan yetersiz':eb<need?'Acente en az %'+need+' EB istiyor':''
  const c={agent,q,n,left:n,net,advance,amount,mandate:true,exclusive,eb,commission,kickback,deposit,rack,flex,release,lag,stop:false,pickups:Array(n).fill(0)}
  let delta=0,lost=0
  if(E.free(s,n)>=q) {
    const withDeal={...s,contracts:[...s.contracts,c]}
    for(let d=s.day;d<s.day+n;d++){
      const a=E.quote(s,d),b=E.quote(withDeal,d)
      delta+=b.gop-a.gop
      lost+=a.sold[0]-b.sold[0]
    }
  }
  return {c,reason,delta,lost,trust,target}
}
export function accept(s,o) {
  const deal=negotiate(s,o)
  if(!deal || deal.reason) return false
  const {c}=deal
  s.contracts.push(c)
  s.signed++
  E.book(s,c.agent+' · dönem avansı',c.advance)
  E.note(s,c.agent+' · '+c.q+' oda, 28 gece. '+(c.exclusive?'Tek yetki':'Paylaşımlı satış'))
  return true
}
