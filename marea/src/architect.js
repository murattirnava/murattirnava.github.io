import {copy,design,price,feasibility,playable} from './coast.js'
import {height,resize} from './storeys.js'
import {wings} from './floors.js'
import * as E from './engine.js'

// Compare each version on its own opening date. No draft mutation or transfer of funds.
export function choices(s,lot,b,slot){
  if(b.draft.cells[slot]!==2)return []
  return [2,3,4,5].map(n=>{
    const plan=copy(b.draft)
    resize(plan,slot,n)
    const q=price(s,lot,plan),d=design(plan,lot)
    const run=playable(plan)?feasibility(s,lot,E,plan).forecasts[b.rate+1]:null
    return {n,q,d,run}
  })
}
export function studio(s,lot,b,slot,button){
  const num=i=>String(i+1).padStart(2,'0')
  const blocks=b.draft.cells.flatMap((v,i)=>v===2?[i]:[])
  const tabs=blocks.map(i=>button('block:'+i,'Blok '+num(i),i===slot?'selected':'')).join('')
  const variants=choices(s,lot,b,slot)
  const current=variants.find(v=>v.n===height(b.draft,slot))
  if(!current)return '<p>Önce bir otel bloğu yerleştir.</p>'
  const plans=variants.map(({n,q,d,run})=>{
    const rows=Array.from({length:n},(_,j)=>'<i class="'+(j===0&&n>2?'top':'')+'"></i>').join('')
    return button('height:'+n,'<span class="arTower">'+rows+'</span><b>'+n+' kat</b><small>'+n*3+' oda</small>'+
      '<em>'+E.money(q.total)+'</em><small>'+(run?E.money(run.net):'—')+'</small>',n===current.n?'selected':'')
  }).join('')
  const top=wings(b.draft).filter(f=>f.slot===slot).pop()
  return '<div class="arBlocks">'+tabs+'</div><div class="arCompare">'+plans+'</div>'+
    '<p>Her sütun, seçili bloğun kat ve oda sayısını, projenin toplam ödemesini ve ilk 30 gecenin tahmini işletme sonucunu gösterir. Yatırım gideri tahmine dahil değildir.</p>'+
    '<div class="cvLine"><span>Tesis · '+current.d.rooms+' oda</span><b>'+current.d.front+' deniz manzaralı</b></div>'+
    '<div class="cvLine"><span>Ödeme sonrası kasa</span><b>'+E.money(s.cash-current.q.total)+'</b></div>'+
    button('penthouse','En üst kata çık · '+top.places.join(' / '),'cvWide')+
    button('cancel','Taslağa dön','cvWide')+
    '<p>Kat seçimi taslağa kaydolur. İnşaatı ayrıca onaylarsın. Her ek kat 74.000 ₺, söküm 8.500 ₺. Katlar yeni parsele taşınırsa yeniden inşa edilir.</p>'
}
