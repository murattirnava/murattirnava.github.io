// Non-guaranteed allotment is incremental. Unpicked rooms are released before arrival.
// Final pickup is frozen at the release cut-off. Stop sale only affects open nights.
export const releases=[2,5,7], lags=[0,7,14], quotas=[0,2,4,6]
export function valid(s){
  if(s.bills!==undefined&&(!Array.isArray(s.bills)||s.bills.length>14||
     !s.bills.every(b=>b&&Number.isInteger(b.day)&&b.day>=s.day&&b.day<s.day+14&&
       Number.isSafeInteger(b.amount)&&b.amount>0&&b.amount<=5000000)||
     new Set(s.bills.map(b=>b.day)).size!==s.bills.length))return false
  return s.contracts.every(c=>c&& (c.flex===undefined?
    c.pickups===undefined&&c.lag===undefined&&c.release===undefined&&c.stop===undefined:
    c.mandate===true&&quotas.includes(c.flex)&&lags.includes(c.lag)&&releases.includes(c.release)&&
    typeof c.stop==='boolean'&&Array.isArray(c.pickups)&&c.pickups.length===c.left&&
    c.pickups.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=c.flex&&(i<=c.release||v===0))))
}
export function quantity(c,index) {return c.q+(c.pickups?.[index]||0)}
export function due(s,d){return s.bills?.find(b=>b.day===d)?.amount||0}
export function toggle(s){
  const c=s.contracts.find(c=>c.mandate&&c.flex)
  if(!c||s.over||s.away||c.left<=c.release+1)return false
  c.stop=!c.stop
  return true
}
export function settle(s,q,E){
  if(s.bills)s.bills=s.bills.filter(b=>b.day>s.day)
  if(q.collection)E.note(s,'Vadeli acente tahsilatı · '+E.money(q.collection))
  for(const c of s.contracts){
    if(!c.mandate||!c.pickups)continue
    if(q.deferred){
      const day=s.day+c.lag
      const bills=s.bills??=[]
      const existing=bills.find(b=>b.day===day)
      if(existing)existing.amount+=q.deferred
      else bills.push({day,amount:q.deferred})
    }
    const i=c.release+1
    if(c.flex&&i<c.left&&!c.stop){
      const d=s.day+i
      const requested=Math.round(c.flex*E.clamp(E.market(s,d).demand*(1-.045*c.release),0,1))
      const picked=Math.max(0,Math.min(E.free(s,1,d,true),requested))
      c.pickups[i]=picked
      if(picked)E.note(s,c.agent+' · '+E.calendar(d)+' için '+picked+' ek oda kesinleşti.')
    }
    c.pickups.shift()
  }
}
