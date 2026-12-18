import {explore,hub,pages} from './hub.js'
import * as Stay from './stays.js'
import {icon as I} from './icons.js'
import * as E from './engine.js'
import {money as tl,pct,calendar} from './engine.js'
import * as R from './revenue.js'
import * as A from './away.js'
import {profile} from './mobile.js'

const button=(action,text,cls='',off=false)=>'<button class="'+cls+'" data-act="'+action+'"'+(off?' disabled':'')+'>'+text+'</button>'
const route=(a,ic,label,sub='')=>button(a,I(ic,20)+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>'+I('ChevronRight',16),'pkLink')
const stat=(name,v)=>'<div><small>'+name+'</small><strong>'+v+'</strong></div>'
const signed=n=>(n>0?'+':'')+tl(n)
const change=x=>x===0?'Baz':(x>0?'+':'−')+'%'+Math.abs(x)
function options(name,key,items,value,label=x=>x) {
  return '<div class="pkRow"><b>'+name+'</b><div>'+items.map(v=>button('option:'+key+':'+v,label(v),v===value?'chosen':'')).join('')+'</div></div>'
}
const pair=(left,right)=>'<div class="pkPair"><section>'+left+'</section><section>'+right+'</section></div>'
const title=(pre,h)=>'<small class="pkOver">'+pre+'</small><h2>'+h+'</h2>'
const main=(a,v,disabled=false)=>button(a,v+I('ArrowRight',18),'pkGold',disabled)
const tabs=[['phone','Compass','Bugün'],['lab','ChartNoAxesCombined','Tahmin'],['partner','Handshake','Pazarlık'],['away','Clock','Devir'],['apps','LayoutGrid','Keşfet']]
export const isPhone=k=>pages.includes(k)||tabs.some(t=>t[0]===k)
let days=90, choice, index=0, terms={...R.opening}, policy={...A.rules}, worker, token=0
export function option(key,n) {
  if(key==='days'){days=n;choice=undefined;index=0}
  if(key==='change') choice=n
  if(key==='index') index=n
  if(['release','flex','lag','fee'].includes(key))terms[key]=n
  if(key in R.terms) terms[key]=n
  if(key in A.limits && key!=='days') policy[key]=n
  if(key==='limit') policy.days=n
}
export function chooseCounter(s,index){
  const offer=R.counters(s,terms)[index]
  if(offer)terms=offer.draft
}
export function sign(s){
  if(!R.accept(s,terms))return false
  terms={...R.opening}
  return true
}
export const mandate=()=>({...policy})
export function commit(s) {
  if(!R.apply(s,days,choice))return false
  choice=undefined
  return true
}
export function stopForecast() { token++;worker?.terminate();worker=null }
export function loadForecast(s,scroll=0) {
  const n=token
  function show(data) {
    if(token!==n)return
    worker?.terminate()
    worker=null
    const target=document.getElementById('pkLab')
    if(target){target.innerHTML=lab(data);target.parentElement.scrollTop=scroll}
  }
  const fallback=()=>{ if(token===n)show(R.advice(s,days)) }
  try{
    worker=new Worker(new URL('analyst.js',location.href))
    worker.onmessage=e=>show(e.data)
    worker.onerror=e=>{e.preventDefault();fallback()}
    worker.postMessage({s,days})
  }catch{fallback()}
}
function chart(rows) {
  const coords=rows.map(({occ},i)=>(i*500/(rows.length-1)).toFixed(1)+','+(91-occ*85).toFixed(1))
  return '<svg class="pkChart" viewBox="0 0 500 100" preserveAspectRatio="none" aria-label="Tahmini doluluk"><defs><linearGradient id="pkFade" x2="0" y2="1"><stop stop-color="#60e4d3" stop-opacity=".42"/><stop offset="1" stop-color="#60e4d3" stop-opacity=".01"/></linearGradient></defs><path d="M0 6H500 M0 48H500 M0 91H500" stroke="#ffffff29" stroke-dasharray="4 4"/><path fill="url(#pkFade)" d="M0 100 L'+coords.join(' ')+' L500 100Z"/><polyline points="'+coords.join(' ')+'" stroke="#71ead3" stroke-width="2.4" fill="none" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><path stroke="#ffd08c" stroke-width="2" d="M'+coords[index].split(',')[0]+' 0V100"/></svg>'
}
function lab(data) {
  const {rows,occ,best,choices,span}=data
  const sel=choices.find(c=>c.shift===choice)||best
  choice=sel.shift
  const r=rows[index]
  return pair(
    '<div class="pkBar">'+title('ANA OTEL · DOLULUK',pct(occ)+' ort.')+options('','days',R.horizon,days,n=>n+' g')+'</div>'+
    chart(rows)+'<input id="pkScrub" type="range" min="0" max="'+(days-1)+'" value="'+index+'" aria-label="Tahmin günü">'+
    '<div class="pkBar"><b>'+calendar(r.day)+'</b><span>'+(r.fest||'Bahçe Deluxe')+' · '+pct(r.occ)+'</span></div>'+
    '<div class="pkStats">'+stat('ADR',tl(r.adr))+stat('RevPAR',tl(r.revpar))+stat('TRevPAR',tl(r.trevpar))+stat('GOPPAR',tl(r.goppar))+'</div>'+
    '<p>Oda fiyatın '+tl(r.rate)+' · Rakip ort. '+tl(r.rival)+' · '+r.guaranteed+' garantili oda</p>',
    title('MAREA AI  /  İLK '+span+' GECE','Fiyat kararı')+
    '<p>'+(best.delta>0?'En yüksek ek faaliyet kârı '+change(best.shift)+' ile '+signed(best.delta)+'.':'Mevcut takvimini koruman daha kârlı.')+'</p>'+
    options('','change',R.shifts,sel.shift,change)+
    '<div class="pkStats">'+stat('Kâr farkı',signed(sel.delta))+stat('Doluluk',pct(sel.occ))+'</div>'+
    main('commitRate',span+' gecelik tarifeyi uygula')+
    '<p>Baz fiyata göre takvimin üzerine yazılır. Tahmin bugünkü ekip, tesis ve kontratlarla hesaplanır. Yeni satış anlaşmaları ve beklenmedik giderler hariç.</p>')
}
export function scrub(i) {
  index=i
}
function partner(s) {
  const active=s.contracts.find(c=>c.mandate)
  const {c,delta,lost,reason,trust,target}=active?{}:R.negotiate(s,terms)
  const bills=[...(s.bills||[])].sort((a,b)=>a.day-b.day)
  const due=bills.length?'<p>İlk tahsilat · '+calendar(bills[0].day)+' · '+tl(bills[0].amount)+'<br>Toplam alacak '+tl(E.sum(bills.map(b=>b.amount)))+'</p>':''
  const item=active||c
  const blocked=reason?.includes('kontenjan')
  const info='<div class="pkStats">'+stat('Net oda',tl(item.net))+stat('Garanti',tl(item.amount))+stat('Avans',tl(item.advance))+stat('Gecelik mahsup',tl(item.advance/item.n))+'</div>'
  const q=E.quote(s)
  if(active) return pair(title('İMZALANDI  /  '+active.left+' GECE KALDI',active.agent)+info+due+
      '<p>Komisyon %'+active.commission+' · EB %'+active.eb+' · Kickback %'+active.kickback+'</p>'+
      '<p>Bugün '+q.pickup+' ek oda · '+(active.release||0)+' gün release · '+(active.lag||0)+' gün vade<br>Bekleyen tahsilat '+tl(E.sum((s.bills||[]).map(b=>b.amount)))+'</p>'+
      (active.flex?button('stopSale',active.stop?'Ek satışı aç':'Stop sale · ek satışı durdur','pkGold',active.left<=active.release+1):''),
    title(active.exclusive?'TEK YETKİ':'PAYLAŞIMLI',active.q+' oda garantili')+
    (active.flex?'<p>Ek kontenjan '+active.flex+' oda · '+(active.stop?'Satış kapalı':'Satış açık')+'. Kesinleşmiş oda-gece '+E.sum(active.pickups)+'. Stop sale mevcut rezervasyonu etkilemez.</p>':'')+'<p>Kalan avans mahsubu '+tl(active.advance*active.left/active.n)+'. Her gün kapanışta mahsup edilir.</p>'+route('open:deal','FileSignature','Tüm kontratlar')+route('open:lab','TrendingUp','Doluluk tahmini'))
  return pair(title('28 GECE  /  GÜVEN '+trust+' / 10',c.agent)+
    options('Garanti','rooms',R.terms.rooms,c.q,n=>n+' oda')+
    options('Avans','deposit',R.terms.deposit,c.deposit,n=>'%'+n)+
    options('Erken rez.','eb',R.terms.eb,c.eb,n=>'%'+n)+
    options('Yetki','exclusive',[0,1],c.exclusive,n=>n?'Tek':'Paylaşımlı')+
    options('Komisyon','fee',[-2,0,2],terms.fee||0,n=>'%'+(c.commission-(terms.fee||0)+n))+
    options('Ek oda','flex',[0,2,4,6],c.flex)+
    (c.flex?options('Release','release',[2,5,7],c.release,n=>n+' gün'):'')+
    options('Vade','lag',[0,7,14],c.lag,n=>n?n+' gün':'Peşin'),
    title('KÂR FARKI  /  28 GECE',blocked?'Yer yok':signed(delta))+info+
    main('acceptMandate',reason||'Kontratı imzala',!!reason)+
    R.counters(s,terms).map(({c:x},i)=>route('counterOffer:'+i,'Handshake','Karşı teklif · %'+x.deposit+' avans / %'+x.eb+' EB',tl(x.advance)+' peşin · '+tl(x.net)+' net oda · İncele')).join('')+
    due+
    (reason?'':'<p>İlk gecenin mahsup sonrası bakiyesi '+tl(c.q*c.net-c.advance/c.n)+' · '+calendar(s.day+c.lag)+' tarihinde tahsil edilir.</p>')+
    '<p>Vade her 7 günde komisyonu 1 puan azaltır. Kâr karşılaştırması sadece garantili satışları içerir. Ek oda satışı release gününde kesinleşir.</p>'+
    '<p>Liste '+tl(c.rack)+' · Komisyon %'+c.commission+' · '+target+' oda-gecede %3 kickback. '+(blocked?'':lost+' bireysel oda-gece satışından vazgeçersin. ')+(c.exclusive?'Yeni acente ve grup anlaşmaları kapanır.':'Diğer acentelerle çalışabilirsin.')+'</p>')
}
function away(s) {
  const p=policy,r=s.returnLog
  return pair(title('GENEL MÜDÜR','Otel sende')+
    options('Gün','limit',A.limits.days,p.days)+
    options('Gider sınırı','budget',A.limits.budget,p.budget,x=>x?x/1000+' bin':'0')+
    options('Taban ₺','floor',A.limits.floor,p.floor)+
    options('Rezerv','reserve',A.limits.reserve,p.reserve,x=>x/1000+' bin')+
    options('Ekip primi','crew',[0,1],p.crew,n=>n?'Yetkili':'Kapalı')+
    options('Satış','strategy',[0,1],p.strategy,n=>n?'Piyasa':'Sabit'),
    (r?title('SON DEVİR  /  '+r.stop,r.count+' gün · '+signed(r.net))+
    '<p>Ort. doluluk '+pct(r.occ)+' · Faaliyet sonucu '+tl(r.profit)+' · Yetkili gider '+tl(r.spend)+'</p>':title('ÇEVRİMDIŞI','Dönüş raporu'))+
    main('armAway',A.busy(s)?'Önce vardiyanı tamamla':'Devret ve ara ver',A.busy(s))+
    '<p>Her tam saat bir oyun günü. Tek seferlik devir onayında oyun durur. Gider sınırı bakım, prim, günlük karar ve 6.500 ₺ müdür ücretini kapsar. Kasa rezervin altına inecekse o gün işlenmez.</p>')
}
function home(s,q) {
  return '<div class="pkHome"><section><small class="pkOver">BODRUM &nbsp; / &nbsp; '+calendar(s.day,{day:'numeric',month:'long',weekday:'long'}).toLocaleUpperCase('tr')+'</small><h2>Marea</h2><div class="pkStats">'+stat('Grup kasası',tl(s.cash))+stat('Doluluk',pct(q.occ))+stat('Puan',E.number(s.rating))+'</div>'+
  main('mainHotel','Otele gir')+'</section><aside>'+title('ANA OTEL  /  '+q.count+' DOLU ODA','Günün akışı')+
  route('open:partner','Handshake','Acente masası',s.contracts.some(c=>c.mandate)?'Aktif kontratın':E.agencies[Math.floor((s.day-1)/7)%6]+' · 28 gece')+
  route('open:stays','KeyRound','Konaklama',Stay.arriving(s)?'Oda '+Stay.arriving(s).no+' · Giriş yapıldı':Stay.profiles[Stay.request(s).id][0]+' · '+Stay.request(s).nights+' gece')+
  route('dinner','Utensils','Akşam servisi','Gün batımı sofrası')+
  route('city','CarFront','Bodrum GT','Marinaya sür')+'</aside></div>'
}
export function pocket(s,q,id) {
  const body=pages.includes(id)?hub(s,q,id):id==='phone'?home(s,q):id==='lab'?'<div id="pkLab">Tahmin hesaplanıyor…</div>':id==='partner'?partner(s):id==='away'?away(s):explore(s)
  return '<div class="pkHead"><span class="emblem"></span><b>MAREA</b><small>POCKET CEO</small><span class="pkVersion">3.0 β5</span><i></i>'+
    button('open:settings',profile.name+' '+I('Settings',17),'pkSet')+button('dismiss',I('X',20)+'<span class="pkClose">Kapat</span>','pkX')+'</div><div class="pkMain">'+body+'</div><div class="pkTabs">'+tabs.map(([k,ic,n])=>button('open:'+k,I(ic,18)+n,k===id?'here':'')).join('')+'</div>'
}
