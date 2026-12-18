// One key per party. Store tariff bands rather than trusting saved money values.
const first=['Duru','Kaan','Selin','Can','Defne','Mert','Ekin','İpek','Efe','Nil','Ozan','Güneş']
const last=['Eren','Aksoy','Duru','Öz','Acar','Ergin','Erden','Deniz','Demir','Kaya','Koral','Şen']
const profiles=[
 ['Balayı','Gün batımını odamızdan izlemek istiyoruz.',3,1050],
 ['İş gezisi','Sabah erken çıkacağım. Sade bir oda yeter.',1,0],
 ['Aile','Çocuklarla geniş bir odada kalmak isteriz.',4,550],
 ['Kısa tatil','Denize bakarak uyanmak güzel olur.',2,450],
 ['Yelken ekibi','Vaktimiz marinada geçecek. Standart oda lütfen.',2,0],
 ['Yıl dönümü','Süit varsa bu akşamı özel kılmak istiyoruz.',3,900]
]
export const arrival=id=>Math.floor(id/100)
export function profile(id,i){
 const day=arrival(id),seq=id%100,seed=day*17+seq+i*31
 const kind=(day-1+seq+i)%6
 const [segment,wish,nights,budget]=profiles[kind]
 return {name:first[seed%12]+' '+last[Math.floor(seed/12)%12],segment,wish,nights,budget,
   face:seed%6,leave:day+nights}
}
export const roomNo=slot=>String((Math.floor(slot/10)+1)*100+slot%10+1)
// Panorama has twelve rooms on its last floor.
export const numberFor=slot=>slot>=30?String(311+slot-30):roomNo(slot)
export function category(slot,n){
 const wing=slot>=20?6:5
 if(slot===n-1||slot===n-wing-1)return 2
 return slot%10>=wing||slot>=30?1:0
}
export function premium(id,i,slot,n){
 const price=[0,450,900][category(slot,n)]
 return profile(id,i).budget>=price?price:0
}
export function validKeys(p,i,n,day){
 if(p.keys===undefined)return true
 if(!n||p.open>day||!Array.isArray(p.keys)||p.keys.length>n)return false
 const ids=new Set(),slots=new Set()
 for(const k of p.keys){
   if(!k||!Number.isSafeInteger(k.id)||arrival(k.id)<p.open||arrival(k.id)>day||
     k.id%100>=n||profile(k.id,i).leave<=day||![-1,0,1].includes(k.band)||
     !Number.isInteger(k.slot)||k.slot<0||k.slot>=n||ids.has(k.id)||slots.has(k.slot)||
     typeof k.paidUpgrade!=='boolean'||(k.paidUpgrade&&!premium(k.id,i,k.slot,n)))return false
   ids.add(k.id);slots.add(k.slot)
 }
 return true
}
export function assemble(lot,i,n,day,target,tariff){
 const fixed=(lot.keys||[]).filter(k=>profile(k.id,i).leave>day)
 const occupied=new Set(fixed.map(k=>k.slot)), ids=new Set(fixed.map(k=>k.id))
 const available=[]
 for(let k=0;k<n;k++){
   const slot=(day*3+7*k+i)%n
   if(!occupied.has(slot))available.push(slot)
 }
 const waiting=[]
 for(let seq=0;fixed.length+waiting.length<target;seq++){
   const id=day*100+seq
   if(!ids.has(id))waiting.push({id,slot:available[waiting.length],band:lot.price,paidUpgrade:false})
 }
 const keyed=k=>({...k,rate:tariff(k.band)+(k.paidUpgrade?premium(k.id,i,k.slot,n):0)})
 return {fixed:fixed.map(keyed),waiting:waiting.map(keyed),available}
}
