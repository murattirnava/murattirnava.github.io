// Direct requests share physical inventory with the daily demand model.
// A reservation locks its price through departure, and never pays at the desk.
export const profiles = [
  ['Ada & Ege','Balayı','Gün doğarken denizi görmek istiyoruz.','İskelede kahvaltı',760],
  ['Derya Işık','Aile','Kızımız ilk defa denize girecek.','Çocuk plaj seti',450],
  ['Selin Aras','İş seyahati','Sabah toplantım için sessiz bir yer arıyorum.','Toplantı odası',580],
  ['Emir Kara','Yelken ekibi','Antrenmana gün ağarmadan çıkıyoruz.','Kumanya',350],
  ['Mina Tan','VIP','Dönüşte havalimanına yetişebilir miyiz?','VIP transfer',1300],
  ['Can & Gül','Yıl dönümü','On yıl önce bu koyda tanıştık.','Çiçek ve pasta',820],
]
// Rooms 101, 102, 203, 204 and 501 are reserved for the existing VIP desk.
export const units=[504,505,506,602,603,405,406,306,502,503,604,605,606]
export const kind=no=>no>=604?2:1
export const active=(s,d=s.day)=>(s.stays||[]).filter(a=>a.start<=d&&a.end>d)
export const turnover=(s,d=s.day)=>(s.stays||[]).filter(a=>!a.clean&&a.end===d)
export const arriving=s=>active(s).find(a=>a.start===s.day)
export function request(s) {
  const id=(s.day-1)%6, nights=[3,2,2,4,2,3][id]
  const loyal=s.reviews?.some(r=>r.id===id&&r.stars===5)
  return {id,nights,loyal,budget:[7650,7000,8050,6900,13500,9200][id]+(loyal?900:0)}
}
export function offers(s,q) {
  if(arriving(s)||s.away||s.over)return []
  const {budget}=request(s)
  const open=units.filter(n=>!(s.stays||[]).some(a=>a.no===n&&(a.end>s.day||a.end===s.day&&!a.clean)))
  const options=[]
  for(const type of [1,2]){
    const no=open.find(n=>kind(n)===type)
    if(!no)continue
    const rate=q.rates[type]
    options.push({no,rate,upgrade:false,ok:rate<=budget})
    if(type===2&&rate>q.rates[1])options.push({no,rate:q.rates[1],upgrade:true,ok:q.rates[1]<=budget})
  }
  return options
}
export function checkIn(s,index,E){
  const choice=offers(s,E.quote(s))[index]
  if(!Number.isInteger(index)||!choice?.ok)return false
  const {no,rate,upgrade}=choice,{id,nights}=request(s)
  const a={id,no,rate,upgrade,start:s.day,end:s.day+nights,gift:false,clean:false}
  ;(s.stays??=[]).push(a)
  E.note(s,profiles[id][0]+' · Oda '+no+' · '+nights+' gece · '+E.money(rate)+'/gece')
  return true
}
export function service(s,no,clean,E){
  const a=(clean?turnover(s):active(s)).find(g=>g.no===no)
  if(!a||s.over||s.away||(!clean&&a.gift))return false
  const guest=profiles[a.id],cost=clean?520:guest[4]
  if(s.cash<cost)return false
  E.book(s,no+' · '+(clean?'Hızlı temizlik':guest[3]),-cost)
  if(clean)a.clean=true
  else a.gift=true
  return true
}
export function settle(s,q,E) {
  if(!s.stays)return
  s.stays=s.stays.filter(a=>a.end>s.day)
  for(const a of s.stays){
    if(a.end!==s.day+1)continue
    const stars=E.clamp(3+Number(a.gift)+Number(!!a.hosted)+Number(a.upgrade||q.satisfaction>=9)-Number(q.crew.eff<.85),1,5)
    const text=profiles[a.id][0]+' · '+stars+'/5 · '+(a.hosted?'Özel daveti unutmayacağız.':a.gift?'İsteğimizi hatırladılar.':stars<3?'Ekip yetişemedi.':'Oda rahattı, küçük bir jest beklerdik.')
    s.rating=E.clamp(s.rating+(stars-3)*.025,4,10)
    s.reviews=[{id:a.id,stars,end:a.end,no:a.no},...(s.reviews||[])].slice(0,18)
    E.note(s,text)
  }
}
export function valid(s){
  if(s.reviews!==undefined&&(!Array.isArray(s.reviews)||s.reviews.length>18||
    !s.reviews.every(r=>r&&units.includes(r.no)&&Number.isInteger(r.id)&&!!profiles[r.id]&&
      Number.isInteger(r.stars)&&r.stars>=1&&r.stars<=5&&Number.isInteger(r.end)&&r.end<=s.day&&r.end>1)))return false
  if(s.stays===undefined)return true
  if(!Array.isArray(s.stays)||s.stays.length>5)return false
  const starts=new Set(),blocked=new Set()
  for(const a of s.stays){
    if(!a||!Number.isInteger(a.start)||a.start<1||a.start>s.day||a.end<s.day||starts.has(a.start)||
      !units.includes(a.no)||!Number.isSafeInteger(a.rate)||a.rate<1||
      ![a.upgrade,a.gift,a.clean].every(v=>typeof v==='boolean')||(a.clean&&a.end!==s.day)||
      (a.upgrade&&kind(a.no)!==2))return false
    const {id,nights}=request({day:a.start})
    if(a.id!==id||a.end!==a.start+nights||a.rate>request({day:a.start}).budget+900)return false
    if(!a.clean&&blocked.has(a.no))return false
    if(!a.clean)blocked.add(a.no)
    starts.add(a.start)
  }
  return true
}
