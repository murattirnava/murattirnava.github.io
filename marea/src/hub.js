import {parcels,projects,lotQuote} from './district.js'
import * as Visits from './rituals.js'
import * as Outings from './outings.js'
import * as Stay from './stays.js'
import * as Life from './life.js'
import * as Rivals from './competition.js'
import * as E from './engine.js'
import {money as tl,calendar} from './engine.js'
import {icon as I} from './icons.js'
const btn=(a,v,cl='',off=false)=>'<button data-act="'+a+'" class="'+cl+'"'+(off?' disabled':'')+'>'+v+'</button>'
const link=(a,n,sub,icon='ArrowUpRight',off=false)=>btn(a,I(icon,19)+'<span>'+n+'<small>'+sub+'</small></span>'+I('ChevronRight',15),'pkLink',off)
const h=(x,y)=>'<small class="pkOver">'+x+'</small><h2>'+y+'</h2>'
const pair=(a,b)=>'<div class="pkPair pkHub"><section>'+a+'</section><section>'+b+'</section></div>'
const card=(a,photo,k,n)=>btn(a,'<img src="preview/'+photo+'.jpg" alt=""><span><small>'+k+'</small><strong>'+n+'</strong></span>'+I('ArrowUpRight',20),'journey')
export const pages=['visits','outings','stays','life','board']
export function explore(s){
 const categories=[
 ['Otel ve misafirler',[
 ['open:stays','Konaklama','KeyRound'],['mainHotel','Ana otel','Hotel'],['night','Gece vardiyası','Clock'],
 ['practice','Resepsiyon provası','KeyRound'],['duty','Kıyı vardiyası','ClipboardList'],['dinner','Akşam servisi','Utensils'],['open:gala','İskele Geceleri','Music'],
 ['open:food','Mutfak','Coffee'],['open:pool','Havuz ve spa','Waves'],['open:team','Personel','Users'],
 ['walk','Tesisi gez','Footprints'],['open:diary','Misafir defteri','BookOpen'],['open:archive','Davet arşivi','NotebookText']]],
 ['Satış ve finans',[
 ['open:finance','Finans','Wallet'],['open:rates','Oda fiyatları','BedDouble'],['open:partner','Acente masası','Handshake'],
 ['open:deal','Kontratlar','FileSignature'],['open:auction','Grup ihalesi','HandCoins'],['open:planner','Satış takvimi','CalendarDays'],
 ['open:lab','MAREA AI','TrendingUp'],['open:gm','Genel müdür','BriefcaseBusiness'],['open:close','Günü bitir','Sunset']]],
 ['Yatırım ve rekabet',[
 ['cove','Kıyı Mimarı','Construction'],['foyer','Kıyı oteli','Layers'],['open:invest','Ana oteli büyüt','Building2'],
 ['open:chain','Otel pazarı','Globe'],['open:board','Holding','ChartColumn'],['open:rank','Rakipler','ChartPie'],
 ['open:franchise','İsim hakkı','FileSignature'],['open:league','Kıyı Ligi','Award'],['open:academy','Yetenekler','Gem']]],
 ['Bodrum ve yaşam',[
 ['open:outings','Bodrum turları','MapPin'],['open:life','Kişisel hesap','UserRound'],['city','Bodrum GT','CarFront'],['open:marina','Mavi Rota','Sailboat'],
 ['reef','Resif Kulübü','Camera'],['city:1','Yat pazarı','Anchor'],['open:season','Sezon','Award'],
 ['open:tasks','Hedefler','Flag'],['open:badges','Rozetler','ShieldCheck'],['open:press','Kıyı Postası','NotebookText'],
 ['open:news','Mesajlar','Bell'],['dismiss','Tesis yönetimi','Map'],['open:settings','Ayarlar','Settings']]]
 ]
 return '<div class="pkExplore"><div class="pkTours">'+
 card('cove','kiyi','TASARLA','Kıyı Mimarı')+card('open:life','gt27','YAŞA','Marea Life')+card('open:board','havadan','BÜYÜ','Holding')+
 '</div>'+categories.map(([title,items])=>'<h3>'+title+'</h3><div class="pkApps">'+items.map(([a,n,i])=>link(a,n,'',i)).join('')+'</div>').join('')+'</div>'
}
function stays(s,q){
 const t=Stay.request(s),p=Stay.profiles[t.id],today=Stay.arriving(s)
 const active=Stay.active(s).reverse(),dirty=Stay.turnover(s)
 const intro=h((t.loyal?'SADIK MİSAFİR':'DOĞRUDAN TALEP')+' · '+t.nights+' GECE',p[0])
 const offers=Stay.offers(s,q)
 const a=today?h('GİRİŞ YAPILDI · '+today.no,p[0])+'<p>'+p[1]+' · '+calendar(today.end)+' çıkış<br>'+tl(today.rate)+' / gece · '+tl(today.rate*t.nights)+' toplam</p>'+
 link('mainHotel:'+today.no,'Odayı ziyaret et','Kat '+Math.floor(today.no/100)+' · '+E.categories[Stay.kind(today.no)],'Footprints')+
 link('open:visits','Kıyı programı','Misafirine özel bir öğleden sonra planla','Sun')+
 link('dinner','Akşam servisine geç','Ekip seçildiğinde masa listesi kesinleşir.','Utensils')+
 link('open:close','Günü bitir','Gecelik gelir kapanışta işlenir.','Sunset'):
 intro+'<p>'+p[1]+' · Gecelik bütçe '+tl(t.budget)+(t.loyal?' · Sadakat +900 ₺':'')+'<br>“'+p[2]+'”</p>'+
 offers.map((o,i)=>link('checkin:'+i,(o.upgrade?'Ücretsiz süit yükseltmesi':E.categories[Stay.kind(o.no)])+' · '+o.no,
 tl(o.rate)+' / gece · '+(o.ok?'Giriş yap':'Bütçe aşıldı'),'KeyRound',!o.ok)).join('')+
 (offers.some(o=>o.ok)?'':link('open:rates','Tarifeyi düzenle','Bireysel fiyatlar','TrendingUp'))
 const b=h('ANA OTEL · '+calendar(s.day).toLocaleUpperCase('tr'),'Konaklayanlar')+
 (dirty.map(v=>link('cleanRoom:'+v.no,'Oda '+v.no+' · Hızlı temizlik','520 ₺ ile şimdi aç veya yarını bekle.','Wrench',s.cash<520)).join(''))+
 (active.length?active.map(v=>{
   const g=Stay.profiles[v.id]
   return '<div class="stayLine">'+link('mainHotel:'+v.no,g[0]+' · '+v.no,(v.end-s.day)+' gece kaldı · '+tl(v.rate)+'/gece','Hotel')+
    (v.gift?'<p>✓ '+g[3]+' sunuldu.</p>':btn('treat:'+v.no,g[3]+' · '+tl(g[4])+' ikram','miniBuy',s.cash<g[4]))+'</div>'
 }).join(''):'<p>Çok geceli ilk misafiri seç. Girişteki fiyat çıkışa kadar korunur. Ekibin hizmeti ve ikramlar ayrılış puanını etkiler.</p>')+
 (s.reviews||[]).slice(0,3).map(r=>'<p>'+Stay.profiles[r.id][0]+' · '+calendar(r.end)+' · '+'★'.repeat(r.stars)+'</p>').join('')+
 (today?'':link('open:visits','Kıyı programını aç','Restoran, spa ve havuz','Waves'))+
 link('night','Gece vardiyası','VIP misafirleri karşıla','Clock')
 return pair(a,b)
}
function life(s){
 const w=Life.wallet(s),amount=Life.dividend(s)
 return pair(h('KİŞİSEL HESAP · '+calendar(s.day).toLocaleUpperCase('tr'),tl(w.balance))+
 '<p>Grup kasası '+tl(s.cash)+'<br>Son yedi günün kârından %20 pay. Şirkette en az 500.000 ₺ kalır.</p>'+
 link('personal:3','Temettü al',amount?tl(amount):s.day<Math.max(8,w.paid+7)?calendar(Math.max(8,w.paid+7))+' itibarıyla':'Dağıtılabilir kâr yok','Coins',!amount)+
 link('city','Sürüşe çık',w.car?'Mercan GT S':'Marea GT','CarFront')+
 link('open:marina','Marinaya git',w.yacht?'Ada 42':'Otelin yat filosu','Sailboat'),
 h('BODRUM · '+w.items.filter(Boolean).length+'/3','Koleksiyonum')+
 Life.assets.map(([name,price,detail],i)=>link(w.items[i]&&i===1?'residence':'personal:'+i,name+' · '+(!w.items[i]?tl(price):i===1?'Eve gir':(i===0?w.car:w.yacht)?'Park et':'Kullan'),detail,['CarFront','Hotel','Sailboat'][i],!w.items[i]&&price>w.balance)).join('')+
 (w.items[1]?'<div class="pkRow"><div>'+['Klasik','Hasır','Kadife'].map((k,i)=>btn('personal:'+(i+4),k,w.decor===i?'chosen':'')).join('')+'</div></div>':'')+
 '<p>Alımlar kişisel bakiyenden düşer. İlk birikim 125.000 ₺.</p>')
}
function board(s){
 const n=Life.chainCount(s)
 return pair(h('MAREA · '+n+' TESİS',s.holding?'Marea Holding':'Yönetim kurulu')+
 '<p>'+n+' / 3 otel · '+E.number(s.rating)+' / 8,5 puan<br>'+s.green+' / 14 kârlı gün · '+tl(s.cash)+' / 1.500.000 ₺</p>'+
 (s.holding?'<p>Merkezi satın alma aktif. Ana otelde servis ve şubelerde genel giderler %6 azaldı.</p>':link('incorporate','Holding kur · 500.000 ₺','Merkezi satın alma ile %6 tasarruf','Building2',!Life.eligible(s)))+
 (s.city?.plots||[]).map((p,i)=>{
   if(!p.paid)return ''
   const q=lotQuote(s,i,E.market(s))
   return link(q.rooms?'cityWalk:'+i:'city:'+(i+5),parcels[i].name+' · '+(p.plan?projects[p.plan-1].name:'Arsa'),
     q.rooms?q.sold+'/'+q.rooms+' tahmini satış · Lobiye gir':p.plan?'Şantiyeye sür · '+calendar(p.open)+' açılış':'Arsaya sür',q.rooms?'Footprints':'CarFront')
 }).join('')+
 link('city:5','Bodrum arsaları','Yel değirmeni ihalesine sür','CarFront')+
 link('open:chain','Yatırım pazarı','Satın al, kirala veya yenile','Globe')+link('cove','Yeni proje','Arsa ve mimari','Construction'),
 h('SON KAPANIŞ','Rakip gruplar')+Rivals.state(s).map((r,i)=>'<div class="rivalLine"><b>'+E.rivals[i]+' · '+Rivals.styles[i]+'</b><p>'+(r.failed?'İflas · '+E.calendar(r.failed):tl(r.cash)+' kasa · '+Object.values(s.owners).filter(x=>x===i).length+' ek tesis'+(r.rate?'<br>%'+r.occ+' doluluk · '+tl(r.rate)+' fiyat · '+tl(r.net)+' net':' · İlk kapanış bekleniyor'))+'</p></div>').join(''))
}
function outings(s){
 const day=s.outing?.day||s.day+1, q=E.quote(s,day)
 const list=Outings.partners.flatMap((p,i)=>Outings.available(s.day,i)?[i]:[])
 const sold=q.outing
 return pair(h(calendar(day).toLocaleUpperCase('tr')+' · '+(q.m.rain?'YAĞMUR':'AÇIK')+' · '+q.m.temperature+'°','Bodrum turları')+
 '<p>'+q.count+' oda tahmini. Katılım doluluğa, misafir profiline ve yağmura göre değişir. Partner avansı iade edilmez.</p>'+
 (sold?'<h3>'+sold.place+' · '+sold.name+'</h3><p>'+sold.buyers+' katılımcı · '+tl(sold.net)+' beklenen net<br>'+tl(sold.bus)+' avans ödendi. Kapanışta '+tl(sold.net+sold.bus)+' tahsil edilecek.</p>'+link('open:close','Günü bitir','Tur günü kapanışında tahsilat','Sunset'):
 list.map(i=>{
   const v=Outings.plan(s,i,day,q.count,q.m.rain)
   return link('reserveTrip:'+i,v.place+' · '+v.name+(v.match?' ★':''),
    v.buyers+'/'+v.seats+' oda · '+tl(v.net)+' tahmini net · '+tl(v.bus)+' avans öde','MapPin',s.cash<v.bus)
 }).join('')),h('TAMAMLANAN ROTALAR · '+(s.experiences||0).toString(2).replaceAll('0','').length+'/10','Yarımada günlüğü')+
 Outings.partners.map(([place,name],i)=>'<p>'+((s.experiences||0)&(1<<i)?'✓':'○')+' '+place+' · '+name+'</p>').join('')+
 '<p>★ Konaklayan bir misafirin ilgi alanına uyuyor.</p>')
}
export function hub(s,q,id){return id==='visits'?itinerary(s,q):id==='outings'?outings(s):id==='stays'?stays(s,q):id==='life'?life(s):board(s)}

function itinerary(s,q){
 const active=Stay.active(s)
 const rows=active.map(a=>{
   const p=Visits.offer(s,a,false),v=a.visit
   const heading=h(a.no+' · '+Visits.venues[v?.zone||p.i],Stay.profiles[a.id][0])
   if(v)return heading+link('visitFloor:'+v.zone,Visits.services[v.zone].name+' · '+(v.gift?'İkram':'Satış'),'Misafiri yerinde gör','Footprints')
   const disabled=s.cash<q.visits.cost+p.cost
   return heading+'<p>'+p.name+' · '+tl(p.cost)+' gider · '+tl(p.net)+' net</p>'+
    (p.reason?'<p>'+p.reason+'</p>':disabled?'<p>Servis maliyeti için kasa yetersiz.</p>':
     link('bookVisit:'+a.no+':0',tl(p.fee)+' karşılığında ayır','Tutar kapanışta tahsil edilir','Handshake')+
     link('bookVisit:'+a.no+':1','İkram et · −'+tl(p.cost),a.hosted?'İkram puanı kazanıldı':'Ayrılışta +1 yıldız · en çok 5','Sun'))
 }).join('')
 return pair(h('ÖĞLEDEN SONRA · '+calendar(s.day),'Kıyı programı')+
   (rows||'<p>Konaklama ekranında giriş yapınca misafirinin ilgisine göre özel servis seçebilirsin.</p>')+
   link('open:stays','Konaklamaya dön','Resepsiyon ve oda atama','KeyRound'),
   h(q.visits.count+' REZERVASYON · NET '+tl(q.visits.net),'Kıyı katını gez')+
   Visits.venues.map((name,i)=>{
    const a=active.find(g=>g.visit?.zone===i)
    return link('visitFloor:'+i,name,a?Stay.profiles[a.id][0]+' · '+a.no:i===0?'Şefin hazırlığını izle':i===3&&!s.pool?'Bakımda':'Ziyaret et','Footprints')
   }).join('')+'<p>Her alan günde bir özel rezervasyon alır. İkram puanı konaklama başına bir kez verilir.</p>')
}
