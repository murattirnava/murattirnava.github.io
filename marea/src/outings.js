// Local excursion partners. A signed event locks the supplier, not tomorrow's room demand.
export const partners=[
 ['Bodrum Merkez','Kale ve çarşı',14,640,3800,155,0,2],
 ['Yalıkavak','Marina tadımı',8,1850,6200,560,0,4],
 ['Türkbükü','Gün batımı iskelesi',12,1370,5900,510,1,0],
 ['Gündoğan','Yelken atölyesi',10,1180,4750,320,1,3],
 ['Gümüşlük','Gün batımı konseri',18,910,7800,210,1,5],
 ['Bitez','Çocuklarla mandalina hasadı',20,610,4350,190,0,1],
 ['Torba','Çam ormanında yürüyüş',16,830,4400,230,1,2],
 ['Turgutreis','Ada turu',14,1230,7400,380,1,3],
 ['Gümbet','Koyda kano',12,940,3950,270,1,0],
 ['Akyarlar','Sörf dersi',10,1190,5200,365,1,5],
]
export const available=(day,i)=>[0,3,7].some(k=>(day-1+k)%10===i)
export function plan(s,i,day,count,rain){
 const [place,name,seats,ticket,minimum,cost,outdoor,segment]=partners[i]
 const match=s.stays?.some(a=>a.id===segment&&a.start<=day&&day<a.end)
 const base=count*(.26+(i%3)*.035+(s.rating-8)*.035)
 const buyers=Math.min(count,seats,Math.max(0,Math.round((base+(match?3:0))*(rain?(outdoor ? .32:1.32):1))))
 const bus=s.holding?Math.round(minimum*.94):minimum
 const net=(ticket-cost)*buyers-bus
 return {place,name,seats,ticket,bus,cost,buyers,match,net}
}
export function reserve(s,i,E){
 if(s.over||s.away||s.outing||!Number.isInteger(i)||!available(s.day,i))return false
 const q=E.quote(s,s.day+1),event=plan(s,i,s.day+1,q.count,q.m.rain)
 if(s.cash<event.bus)return false
 E.book(s,event.place+' · Etkinlik avansı',-event.bus)
 s.outing={i,day:s.day+1,bus:event.bus}
 return true
}
export function accounting(s,day,count,rain){
 if(!s.outing||s.outing.day!==day)return
 const a=plan(s,s.outing.i,day,count,rain)
 return {...a,bus:s.outing.bus,net:(a.ticket-a.cost)*a.buyers-s.outing.bus}
}
export function settle(s,q,note,money){
 if(!q.outing)return
 const a=q.outing
 note(s,a.place+' · '+a.buyers+' katılımcı · etkinlik neti '+money(a.net))
 s.experiences=(s.experiences||0)|(a.buyers>0?1<<s.outing.i:0)
 delete s.outing
}
export function valid(s){
 if(s.experiences!==undefined&&(!Number.isInteger(s.experiences)||s.experiences<0||s.experiences>1023))return false
 const a=s.outing
 if(a===undefined)return true
 if(!a||!Number.isInteger(a.i)||!partners[a.i]||![s.day,s.day+1].includes(a.day)||!available(a.day-1,a.i))return false
 const fee=partners[a.i][4]
 return a.bus===fee||!!s.holding&&a.bus===Math.round(fee*.94)
}
