import {profile} from './city-keys.js'
import {register,lotQuote,parcels,projects} from './district.js'
import {location,levelName} from './floors.js'
import {preset} from './coast.js'
import {market,money} from './engine.js'

// The city already settles a single daily quote. The directory just assigns
// those sales to physical rooms, without opening a second property account.
export function building(s,i){
  const plot=s.city?.plots[i]
  if(!Number.isInteger(i)||!plot?.paid||!plot.plan||plot.open>s.day)return
  const {quote:q,fixed,waiting}=register(s,i,market(s)),name=projects[plot.plan-1].name
  const plan=preset([1,0,2][plot.plan-1])
  const levels=[{main:true,office:true,project:plot.plan,queue:waiting.slice(0,2).map(k=>profile(k.id,i).face),level:0,slot:-1,name,places:['Satış ofisi','Resepsiyon','Genel müdür']}]
  const rooms=[]
  for(let level=1;level<=plot.plan;level++){
    const count=level===plot.plan?q.rooms-10*(level-1):10
    for(let wing=0;wing<2;wing++){
      const units=Array.from({length:count/2},(_,j)=>{
        const no=String(level*100+wing*count/2+j+1)
        const type=level===plot.plan&&j===count/2-1?2:wing?1:0
        const r={no,type,occupied:false}
        rooms.push(r)
        return r
      })
      levels.push({main:true,project:plot.plan,slot:levels.length,level,name:wing?'Deniz kanadı':'Avlu kanadı',units,places:units.map(r=>r.no)})
    }
  }
  for(const k of waiting)Object.assign(rooms[k.slot],{occupied:true,pending:true})
  for(const k of fixed)Object.assign(rooms[k.slot],{occupied:true,visitor:profile(k.id,i).face,guest:k.id})
  return {levels,q,name,plan,rooms}
}
export function cityHouse(s,i,button,session){
  const view=building(s,i)
  if(!view)return
  const {levels,q,name}=view
  const back=()=>session?button('endPractice','Provadan çık','cvWide'):button('returnCar','Araca dön','cvWide')
  function directory(){
    return '<div class="hmTotal"><span>'+parcels[i].name+'</span><span>'+q.sold+' / '+q.rooms+' satış tahmini</span></div>'+
      '<p>'+name+' · '+money(q.rate)+' / gece · '+money(q.profit)+' günlük faaliyet kârı</p>'+
      button('arrivals','Resepsiyon · Oda ata','cvWide')+
      '<div class="hmLevels">'+levels.map((f,k)=>button('level:'+k,'<strong>'+levelName(f)+'</strong><span>'+f.places.join(' · ')+'</span>'+
        (f.units?'<small>'+f.units.filter(r=>r.occupied).length+' / '+f.units.length+' satış</small>':''),'hmFloor')).join('')+'</div>'+
      button('cityRates','Satış ofisi · Fiyatları karşılaştır','cvWide')+
      back()
  }
  function guide(f,pos){
    const j=location(f,pos)
    if(j<0)return button('levels','Asansör','cvGo')
    if(f.office)return button(j===0?'cityRates':j===1?'arrivals':'levels',j===0?'Tarifeyi yönet':j===1?'Resepsiyon':'Tesis raporu','cvGo')+
      (session?button('endPractice','Provadan çık','cvGo cvDoor'):button('returnCar','Araca dön','cvGo cvDoor'))
    const r=f.units[j]
    return '<div class="hmTag">'+r.no+' · '+['Standart','Deniz Deluxe','Panorama Süit'][r.type]+' · '+(r.pending?'Giriş bekleniyor':r.occupied?profile(r.guest,i).name:'Boş')+'</div>'+
      button(r.guest?'resident:'+r.guest:'arrivals','Resepsiyon','cvGo')+
      button('room:-1','Koridora dön','cvGo')
  }
  function rates(){
    const plot=s.city.plots[i]
    return '<p>'+name+' · '+parcels[i].name+'<br>Günlük tahmini doluluk ve faaliyet kârı</p>'+
      [-1,0,1].map((price,k)=>{
        const city={...s.city,plots:s.city.plots.map((p,j)=>j===i?{...p,price}:p)}
        const a=lotQuote({...s,city},i,market(s))
        return button('cityPrice:'+k,(plot.price===price?'✓ ':'')+money(a.rate)+' · '+a.sold+'/'+q.rooms+' oda · '+money(a.profit),'cvWide',plot.price===price)
      }).join('')+'<p>Yeni tarife yalnızca bekleyen ve yeni taleplere uygulanır.</p>'+button('arrivals','Resepsiyona dön','cvWide')
  }
  return {...view,directory,guide,rates}
}
