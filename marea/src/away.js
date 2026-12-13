import * as E from './engine.js'
import * as S from './season.js'
import {run} from './supper.js'
import {schedule,review} from './shift.js'
export const duration=3600000
export const limits={days:[1,3,7,30],budget:[0,50000,150000,500000],floor:[1000,3500,5000,7000],crew:[0,1],strategy:[0,1],reserve:[100000,500000,1000000]}
export const rules={days:3,budget:150000,floor:3500,crew:1,strategy:1,reserve:500000}
export const allowed=p=>Object.keys(limits).every(k=>limits[k].includes(p?.[k]))
export function busy(s) {
  if(s.supper?.plan.day===s.day && run(s.supper.plan,s.supper.moves).step!=='done') return true
  return Object.entries(s.bays||{}).some(([i,b])=>b.shift?.day===s.day &&
    review(schedule(b.live,s.day,+i),b.shift.moves).step!=='done')
}
export function arm(s,p,now) {
  if(s.over || !allowed(p) || s.away || busy(s) || !Number.isSafeInteger(now) || now<(s.lastClock||0)) return false
  s.away={...p,start:now,day:s.day}
  s.lastClock=now
  return true
}
// Return a replacement snapshot. The clock token and all results commit together.
export function settle(source,now) {
  const p=source.away
  if(!p) return
  const s=JSON.parse(JSON.stringify(source))
  delete s.away
  const elapsed=now-p.start
  const unsafe=!allowed(p)||!Number.isSafeInteger(elapsed)||elapsed<0||elapsed>31*24*duration||p.day!==s.day||p.start!==s.lastClock
  const count=unsafe?0:Math.min(p.days,Math.floor(elapsed/duration))
  if(!unsafe) s.lastClock=now
  const report={first:s.day,count:0,spend:0,net:0,occ:0,profit:0,stop:unsafe?'Saat veya kayıt değişti':count?'Süre doldu':'Bir saat dolmadı'}
  let current=s
  for(let i=0;i<count;i++){
    if(current.over || current.cash<p.reserve || busy(current)){ report.stop='Kasa veya vardiya sınırı';break }
    const v=JSON.parse(JSON.stringify(current))
    const savedAuto=v.auto
    v.auto=false
    if(p.strategy) v.rates=E.recommended(v)
    else v.rates=source.rates.slice()
    const factor=1+S.shift(v,v.day)/100
    v.rates=v.rates.map(n=>Math.max(n,Math.ceil(p.floor/factor)))
    if(!v.decision) {
      const e=E.eventFor(v.day)
      E.choose(v,e[3]>=e[7]?1:2)
    }
    if(v.condition<73 && !v.maintenance) E.purchase(v,'care')
    if(p.crew && v.morale<54) E.purchase(v,'rest')
    E.book(v,'Genel müdür ücreti',-E.gmFee)
    const spend=-E.sum(v.ledger.slice(current.ledger.length).map(x=>Math.min(x[1],0)))
    if(report.spend+spend>p.budget){report.stop='Harcama limiti';break}
    const day=E.advance(v)
    v.auto=savedAuto
    v.rates=savedAuto?E.recommended(v):source.rates.slice()
    if(v.cash<p.reserve || v.over){report.stop='Acil durum rezervi';break}
    current=v
    report.spend+=spend
    report.occ+=day.occ
    report.profit+=day.profit
    report.count++
  }
  report.occ/=Math.max(1,report.count)
  report.net=current.cash-source.cash
  current.returnLog=report
  return current
}
