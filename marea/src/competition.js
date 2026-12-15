// Rivals settle once per close. Quotes are side-effect free even on the forecast worker.
export const styles=['Prestij','Doluluk','Tasarruf','Dengeli']
const initial=[16700000,12000000,9400000,13800000]
export const state=s=>s.groups||initial.map(cash=>({cash,rate:0,occ:0,net:0,stars:0,failed:0}))
export function settle(s,q,E){
  const groups=s.groups=state(s)
  const free=E.properties.filter(p=>!E.reserved(s,p.id)&&!s.owned.includes(p.id)&&s.owners[p.id]===undefined)
  const bids=[]
  groups.forEach((r,i)=>{
    if(r.failed)return
    const ids=Object.keys(s.owners).filter(id=>s.owners[id]===i)
    const rooms=36+5*i+ids.reduce((n,k)=>n+E.properties[k].rooms,0)
    r.rate=q.m.competitors[i]
    r.occ=E.clamp(Math.round(100*(q.m.demand*.81+.025*r.stars+.12*(q.rates[0]/r.rate-1)
      +[0,.09,.04,0][i]+(E.rand(s.day,701+i)-.5)*.14)),0,100)
    const sold=Math.round(rooms*r.occ/100)
    r.net=Math.round(sold*(r.rate*.84-[1380,1170,930,1250][i])-rooms*[1420,1100,890,1180][i])
    r.cash+=r.net
    if(r.cash<0){
      r.failed=s.day
      for(const id of ids)delete s.owners[id]
      E.note(s,E.rivals[i]+' iflas etti. Tesisleri pazara döndü.')
    }else if(s.day%6===0){
      const offers=free.filter(p=>p.price+500000<=r.cash)
      const score=p=>[p.price,p.rooms,-p.price,p.rooms*160000-p.price][i]
      const pick=offers.sort((a,b)=>score(b)-score(a))[0]
      if(pick)bids.push({r,i,pick,weight:E.rand(s.day,i+814)+Math.min(.35,r.cash/1e8)})
    }else if(s.day%40===i*7&&r.stars<4&&r.cash>2500000){
      r.cash-=650000
      r.stars++
      E.note(s,E.rivals[i]+' odalarını yeniledi. Hizmet seviyesi '+r.stars+'/4.')
    }
  })
  if(bids.length){
    const {r,i,pick}=bids.sort((a,b)=>b.weight-a.weight)[0]
    s.owners[pick.id]=i
    r.cash-=pick.price
    E.note(s,E.rivals[i]+', '+pick.name+' tesisini satın aldı.')
  }
}
export function valid(s){
  return s.groups===undefined||Array.isArray(s.groups)&&s.groups.length===4&&s.groups.every(r=>r&&
    [r.cash,r.rate,r.occ,r.net,r.stars,r.failed].every(Number.isSafeInteger)&&r.rate>=0&&r.rate<100000&&
    r.occ>=0&&r.occ<=100&&r.stars>=0&&r.stars<=4&&r.failed>=0&&r.failed<=s.day)
}
