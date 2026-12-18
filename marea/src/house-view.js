import * as Visits from './rituals.js'
import {profiles} from './stays.js'
import * as E from './engine.js'
import { hotel, request, extras, offer } from './house.js'
import { cast } from './night.js'
import { levelName, location } from './floors.js'

const tl=E.money
export function mainHotel(s,button) {
  const q=E.quote(s),{rooms,levels}=hotel(s,q)
  levels.push({main:true,slot:-3,level:0,name:'Kıyı katı',venue:true,places:Visits.venues,zones:['kitchen','dining','spa','pool'],
    visits:(s.stays||[]).filter(a=>a.visit),pool:s.pool,occupied:q.count,
    upgrades:[0,s.level[1],s.level[3],s.level[2]],team:s.staff})
  const pending=()=>request(s,rooms)
  const floorButton=(f,i)=>button('level:'+i,
    '<strong>'+levelName(f)+'</strong><span>'+f.places.join(' · ')+'</span>'+
    (f.units?'<small>'+f.units.filter(r=>r.occupied).length+' / '+f.units.length+' dolu</small>':''),
    'hmFloor')
  function directory(){
    const t=pending()
    return '<div class="hmTotal"><span>'+q.count+' / '+rooms.length+' dolu</span><span>'+q.guaranteed+' garantili</span><span>'+E.pct(q.occ)+'</span></div>'+
      (t?button('locate','Oda '+t.r.no+' · '+t.guest+' seni bekliyor →','hmNote'):
        '<p>'+(s.concierge?.day===s.day?'Bugünkü talep yanıtlandı.':'Bekleyen talep yok.')+'</p>')+
      button('desk:stays','Resepsiyon · Konaklama ve oda atama →','cvWide')+
      button('level:'+(levels.length-1),'Kıyı katı · Mutfak, restoran, spa ve havuz','cvWide')+
      '<div class="hmLevels">'+levels.slice(0,-1).map(floorButton).join('')+'</div>'
  }
  function guide(f,pos) {
    const j=location(f,pos)
    if(j<0)return button('levels','Asansör','cvGo')
    if(f.venue){
      const a=f.visits.find(v=>v.visit.zone===j)
      return (a?'<div class="hmTag">'+profiles[a.id][0]+' · '+a.no+'</div>':'')+
        button(['desk:food','dinner','desk:pool','desk:pool'][j],['Menüyü düzenle','Akşam servisini aç','Spa yönetimi','Havuz yönetimi'][j],'cvGo')+
        button('desk:visits','Kıyı programı','cvGo hmListen')
    }
    if(f.office) {
      const labels=f.admin?['Nakit akışı','Satış takvimi','Ekibi yönet']:['Kontrat masası','Misafir defteri','Yetki ver']
      const actions=f.admin?['finance','planner','team']:['partner','night','away']
      return button('desk:'+actions[j],labels[j],'cvGo')+button('levels','Katlar','cvGo cvDoor')
    }
    const r=f.units[j],t=pending()
    const prefix=r.stay?profiles[r.stay.id][0]:r.dirty?'Temizlik bekliyor':r.visitor===undefined?(r.occupied?(r.agency?'Garanti':'Bireysel'):'Boş'):cast[r.visitor].name
    if(r.stay?.visit)return '<div class="hmTag">'+prefix+' · '+Visits.venues[r.stay.visit.zone]+'</div>'+button('desk:visits','Kıyı programı','cvGo')+button('room:-1','Koridora dön','cvGo')
    return '<div class="hmTag">'+prefix+' · '+E.categories[r.type]+'</div>'+
      (t?.r.no===r.no?button('concierge','Talebi dinle','cvGo hmListen'):'')+
      (r.stay||r.dirty?button('desk:stays','Konaklama','cvGo'):'')+button('room:-1','Koridora dön','cvGo')
  }
  function enquiry(id) {
    const t=pending()
    if(!t)return ''
    const context='<div class="hmTotal"><span>'+t.guest+'</span><span>Bütçe '+tl(t.budget)+'</span></div><p>“'+t.note+'”</p>'
    if(id===undefined)return context+extras.map((x,i)=>button('selectExtra:'+i,x.name,'cvWide')).join('')+
      '<p>Bir teklif hakkın var. Kabul edilmezse masraf çıkmaz.</p>'
    const x=extras[id]
    return context+'<strong>'+x.name+' · maliyet '+tl(x.cost)+'</strong>'+
      [0,x.base,x.base+750].map((amount,i)=>button('sellExtra:'+id+':'+i,
        (amount?tl(amount):'İkram')+' · '+(i?'Net +'+tl(amount-x.cost):'Net '+tl(-x.cost))+' · +'+(i?'0,01':'0,05')+' puan','cvWide',s.cash<x.cost)).join('')+
      (s.cash<x.cost?'<p>Maliyet için kasa yetersiz.</p>':'')+button('concierge','Seçimi değiştir','cvWide')
  }
  function arrive() {
    const t=pending()
    if(!t)return
    const k=levels.findIndex(f=>f.places.includes(t.r.no))
    return [k,levels[k].places.indexOf(t.r.no)]
  }
  return {levels,directory,guide,enquiry,arrive,sell:(id,price)=>offer(s,id,price,E)}
}
