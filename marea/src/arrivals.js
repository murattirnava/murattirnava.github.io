import * as E from './engine.js'
import {market,money,calendar,advance,fresh} from './engine.js'
import {transact,register} from './district.js'
import {numberFor,category,profile,premium,arrival} from './city-keys.js'

export const labels=['Standart','Deniz Deluxe','Panorama Süit']
export function practice(){
  const game=fresh()
  transact(game,5,'bid',3,E)
  transact(game,5,'build',2,E)
  for(let j=0;j<6;j++)advance(game)
  E.choose(game,2)
  return game
}

export function desk(s,i,button,mode,session){
  const {fixed,waiting,available,quote}=register(s,i,market(s))
  if(session?.days===3){
    const metric=(name,value)=>'<div class="cvLine"><span>'+name+'</span><b>'+value+'</b></div>'
    return '<div class="keyEnd"><h2>Üç gecenin ardından</h2>'+
      metric('Verdiğin anahtarlar',session.admitted)+metric('Çıkış yapan gruplar',session.departures)+
      metric('Oda farkı geliri',money(session.extra))+metric('Farktan net katkı',money(session.extra*.82))+
      metric('Toplam faaliyet kârı',money(session.total))+
      '<p>Oda farkının %18 kesinti sonrası katkısı kâra dahil. Prova kariyer kasanı etkilemedi.</p>'+
      button('nightShift:'+s.day,'Provadan çık','keyGold')+'</div>'
  }
  const [view,key,chosen]=mode.split(':')
  const list=view==='resident'?fixed:waiting
  const k=list.find(x=>x.id===Number(key))||list[0]
  const stat=(v,l)=>'<span><b>'+v+'</b>'+l+'</span>'
  const row=r=>{
    const g=profile(r.id,i)
    return button(view+':'+r.id,'<b>'+g.name+'</b><small>'+g.segment+' · '+(view==='resident'?numberFor(r.slot):g.nights+' gece')+'</small>',r===k?'inFocus':'')
  }
  function detail(){
    if(!k)return '<p>'+(view==='resident'?'Henüz anahtar verilmedi. Girişler sekmesinden bir misafir seç.':'Bekleyen kimse yok. Konaklayanları görmek için İçeride sekmesine geç.')+'</p>'
    const g=profile(k.id,i)
    if(view==='resident')return '<h2>'+g.name+'</h2><div>'+g.segment+' · '+calendar(arrival(k.id))+' – '+calendar(g.leave)+'</div>'+
      '<p>'+labels[category(k.slot,quote.rooms)]+' · '+numberFor(k.slot)+'<br>'+money(k.rate)+' / gece · '+(g.leave-s.day)+' gece kaldı</p>'+
      button('follow:'+k.id,'Odaya git · '+numberFor(k.slot),'keyGold')+
      '<p>Tarife değişse de bu misafirin fiyatı ve oda numarası korunur.</p>'
    const slot=available.includes(+chosen)?+chosen:k.slot
    const fee=premium(k.id,i,slot,quote.rooms)
    const room=labels[category(slot,quote.rooms)]
    const ranked=available.slice().sort((a,b)=>premium(k.id,i,b,quote.rooms)-premium(k.id,i,a,quote.rooms)||a-b)
    ranked.unshift(...ranked.splice(ranked.indexOf(k.slot),1))
    const charge=fee>0?' · +'+money(fee):category(slot,quote.rooms)?' · Ücretsiz yükseltme':''
    return '<h2>'+g.name+'</h2><div>'+g.segment+' · '+g.nights+' gece · Çıkış '+calendar(g.leave)+'</div>'+
      '<p>“'+g.wish+'”</p>'+
      '<div class="keyChoices">'+ranked.map(n=>button('arrivals:'+k.id+':'+n,numberFor(n)+'<small>'+['Avlu','Deniz','Süit'][category(n,quote.rooms)]+'</small>',slot===n?'inFocus':'')).join('')+'</div>'+
      '<div class="keyQuote">Oda '+numberFor(slot)+' · '+room+charge+(fee?' / gece':'')+'</div>'+
      button('issue:'+k.id+':'+slot,'Anahtarı ver · '+money(k.rate+fee)+' / gece','keyGold')+
      '<p>Gecelik ek bütçe '+money(g.budget)+'. Deniz odası 450 ₺, süit 900 ₺ farkla satılır. Bütçeyi aşan fark ikram edilir. Gelir gece kapanışında işlenir.</p>'
  }
  const turn=session?button('nightShift:'+s.day,'Geceyi kapat · '+(session.days+1)+'/3','keyNext'):''
  const prior=s.city.plots[i].lastNight
  const summary=session?.days?'<div class="keyNight">Son gece · '+money(session.last)+' faaliyet kârı · '+session.out+' çıkış<br>Prova boyunca oda farkı '+money(session.extra)+'</div>':prior?'<div class="keyNight">Dün · '+money(prior.net)+' faaliyet kârı · '+prior.out+' çıkış · '+money(prior.extra)+' oda farkı</div>':''
  return '<div class="keyStats">'+stat(calendar(s.day),'Bodrum')+stat(quote.sold+' / '+quote.rooms,'Satış tahmini')+stat(money(quote.profit),'Gecelik kâr')+turn+'</div>'+
    '<div class="keyGrid"><section><div class="keyTabs">'+button('arrivals','Girişler '+waiting.length,view==='arrivals'?'inFocus':'')+
      button('resident','İçeride '+fixed.length,view==='resident'?'inFocus':'')+'</div><div class="keyList">'+list.map(row).join('')+'</div></section>'+
    '<section>'+summary+detail()+button('cityRates','Satış ofisi','cvWide')+
    '<p>Bekleyen talepler fiyatla değişir. Gece ekibi kalan girişleri otomatik yapar.'+(session?' Prova ana kariyerden bağımsızdır. Çıkışta sıfırlanır.':'')+'</p></section></div>'
}
