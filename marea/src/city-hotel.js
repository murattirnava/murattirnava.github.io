import {lotQuote,parcels,projects} from './district.js'
import {location,levelName} from './floors.js'
import {preset} from './coast.js'
import {market,money} from './engine.js'

// The city already settles a single daily quote. The directory just assigns
// those sales to physical rooms, without opening a second property account.
export function building(s,i){
  const plot=s.city?.plots[i]
  if(!Number.isInteger(i)||!plot?.paid||!plot.plan||plot.open>s.day)return
  const q=lotQuote(s,i,market(s)),name=projects[plot.plan-1].name
  const plan=preset([1,0,2][plot.plan-1])
  const levels=[{main:true,office:true,level:0,slot:-1,name,places:['Satış ofisi','Resepsiyon','Genel müdür']}]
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
      levels.push({main:true,slot:levels.length,level,name:wing?'Deniz kanadı':'Avlu kanadı',units,places:units.map(r=>r.no)})
    }
  }
  for(let k=0;k<q.sold;k++)rooms[(s.day*3+7*k+i)%rooms.length].occupied=true
  return {levels,q,name,plan,rooms}
}
export function cityHouse(s,i,button){
  const view=building(s,i)
  if(!view)return
  const {levels,q,name}=view
  function directory(){
    return '<div class="hmTotal"><span>'+parcels[i].name+'</span><span>'+q.sold+' / '+q.rooms+' dolu</span></div>'+
      '<p>'+name+' · '+money(q.rate)+' / gece · '+money(q.profit)+' günlük faaliyet kârı</p>'+
      '<div class="hmLevels">'+levels.map((f,k)=>button('level:'+k,'<strong>'+levelName(f)+'</strong><span>'+f.places.join(' · ')+'</span>'+
        (f.units?'<small>'+f.units.filter(r=>r.occupied).length+' / '+f.units.length+' dolu</small>':''),'hmFloor')).join('')+'</div>'+
      button('cityRates','Satış ofisi · Fiyatları karşılaştır','cvWide')+
      button('returnCar','Araca dön','cvWide')
  }
  function guide(f,pos){
    const j=location(f,pos)
    if(j<0)return button('levels','Asansör','cvGo')
    if(f.office)return button(j===0?'cityRates':'levels',j===0?'Tarifeyi yönet':j===1?'Oda listesi':'Tesis raporu','cvGo')+
      button('returnCar','Araca dön','cvGo cvDoor')
    const r=f.units[j]
    return '<div class="hmTag">'+r.no+' · '+['Standart','Deniz Deluxe','Panorama Süit'][r.type]+' · '+(r.occupied?'Dolu':'Boş')+'</div>'+
      button('room:-1','Koridora dön','cvGo')
  }
  function rates(){
    const plot=s.city.plots[i]
    return '<p>'+name+' · '+parcels[i].name+'<br>Günlük tahmini doluluk ve faaliyet kârı</p>'+
      [-1,0,1].map((price,k)=>{
        const city={...s.city,plots:s.city.plots.map((p,j)=>j===i?{...p,price}:p)}
        const a=lotQuote({...s,city},i,market(s))
        return button('cityPrice:'+k,(plot.price===price?'✓ ':'')+money(a.rate)+' · '+a.sold+'/'+q.rooms+' oda · '+money(a.profit),'cvWide',plot.price===price)
      }).join('')+'<p>Seçim bugünden itibaren yalnızca bu tesiste geçerlidir.</p>'
  }
  return {...view,directory,guide,rates}
}
