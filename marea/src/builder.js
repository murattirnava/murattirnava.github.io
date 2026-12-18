import {cityHouse} from './city-hotel.js'
import {desk as arrivalDesk} from './arrivals.js'
import {premium} from './city-keys.js'
import {transact,checkIn} from './district.js'
import {studio} from './architect.js'
import {resize,height,swap} from './storeys.js'
import { schedule, review, recover, visitEvents, kits } from './shift.js'
import { mainHotel } from './house-view.js'
import { cast } from './night.js'
import { wings, location, levelName } from './interior.js'
import { snapshot, card } from './postcard.js'
import * as C from './coast.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'
import { coastView } from './cove-view.js'
import { landing } from './cove-model.js'
const tl = E.money
const money = (n) => (n > 0 ? '+' : '') + tl(n)
const button = (key, t, cls = '', disabled = false, label = '') =>
  '<button data-cove="' +
  key +
  '" class="' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  (label ? ' aria-label="' + label + '" title="' + label + '"' : '') +
  '>' +
  t +
  '</button>'
const tool = (a, icon, title, extra = '') => button(a, I(icon, 19), 'cvIcon ' + extra, false, title)
const call = (k, t, disable = false) => button(k, t, 'cvCall primary', disable)
const line = (t, v) => '<div class="cvLine"><span>' + t + '</span><b>' + v + '</b></div>'
const gold = (t) => '<small class="cvCap">' + t + '</small>'
const cellNo = (i) => String(i + 1).padStart(2, '0')
const title = (p, i) =>
  i === 9 ? (p.pier < 0 ? 'Sahil' : 'İskele') : C.pieces[p.cells[i]][0] + ' ' + cellNo(i)
const byId = (x) => document.getElementById(x)
export function builder(s, initial, opts) {
  const root = document.createElement('div'),
    ctrl = new AbortController(),
    listen = (o, k, f, opt = {}) => o.addEventListener(k, f, { signal: ctrl.signal, ...opt })
  root.id = 'builder'
  root.innerHTML =
    '<div id="cvHead"></div><section id="cvStage"><canvas id="cvWorld"></canvas><div id="cvPins"></div><div id="cvTools"></div><div id="cvStatus"></div><div id="cvMessage" hidden></div></section><div id="cvDeck"></div><div id="cvModal" hidden></div>'
  document.body.append(root)
  byId('app').inert = true
  const canvas = byId('cvWorld'),
    stage = byId('cvStage'),
    pins = byId('cvPins'),
    modal = byId('cvModal'),
    deck = byId('cvDeck'),
    status = byId('cvStatus')
  const undo = [[], [], []],
    redo = [[], [], []]
  let floor = null,
    visitors = [],
    levels = []
  let lot = C.lots[initial] ? initial : 0,
    slot = 7,
    tab = 0,
    move = -1,
    walk = false,
    film = false,
    sim,
    toastTime = 0,
    lastStep = '',
    sheet = '',
    pressed = {},
    touch = null
  const home=opts.residence
  const urban=opts.urban
  const session=opts.practice?{days:0,extra:0,total:0,admitted:0,departures:0}:null
  let house=urban!==undefined?cityHouse(s,urban,button,session):home?{
    levels:[{name:'Gümüşlük evi',main:true,private:true,level:0,places:['Mutfak','Salon','Deniz süiti'],zones:['kitchen','lounge',null],units:[{type:0},{type:0},{type:2}]}],
    guide:()=>button('desk:life','Dekoru değiştir','cvGo')+button('desk:phone','İşe dön','cvGo'),
    directory:()=>button('desk:life','Kişisel hesaba dön','cvWide')
  }:opts.mainHotel?mainHotel(s,button):null
  const site = () => C.get(s, lot)
  const draft = () => site().draft
  const workDays=()=>C.same(site().live,draft())?Math.max(0,site().opens-s.day):0
  const active = () => C.opened(s, lot) && C.same(site().live, draft())
  const count = () => C.progress(s, lot)
  const target = () => C.stops(draft())[count()]
  const axes = { x: 0, z: 0 }
  function message(t) {
    byId('cvMessage').textContent = t
    byId('cvMessage').hidden = false
    toastTime = 3.5
  }
  function fallback() {
    sim?.dispose()
    sim = null
    root.classList.add('cvFlat')
    walk = false
  }
  try {
    sim = coastView(canvas, home?{...C.preset(0),style:1,decor:s.personal.decor,fabric:s.personal.decor}:house?(house.plan||C.preset(0)):draft(), lot, opts.reduce, !!house,house?0:workDays())
  } catch (e) {
    fallback()
  }
  function rebuild() {
    if (sim)
      try {
        sim.set(draft(), lot,workDays())
      } catch (e) {
        fallback()
      }
  }
  function change(p, push = true) {
    if (C.same(draft(), p)) return draw()
    const before = C.copy(draft())
    if (!C.edit(s, lot, p)) return
    if (push) {
      undo[lot].push(before)
      if (undo[lot].length > 36) undo[lot].shift()
      redo[lot] = []
    }
    opts.save()
    opts.chime()
    rebuild()
    draw()
  }
  const picker = (key, arr, selected, cls = '') =>
    '<div class="cvPick ' +
    cls +
    '">' +
    arr.map((v, j) => button(key + ':' + j, v, selected === j ? 'on' : '')).join('') +
    '</div>'
  function planTools(p) {
    const v = p.cells[slot]
    const selected =
      (v===2?button('studio',cellNo(slot)+' · '+height(p,slot)+' kat ▾','arOpen'):gold(cellNo(slot) + ' · ' + C.pieces[v][0])) +
      '<div>' +
      button('move', I('RefreshCw', 14) + (move >= 0 ? 'Vazgeç' : 'Taşı'), move >= 0 ? 'on' : '', !v) +
      button('undo', I('RotateCcw', 16), '', !undo[lot].length, 'Geri al') +
      button('redo', I('RotateCcw', 16), 'cvReverse', !redo[lot].length, 'Yinele') +
      button('plans', I('LayoutGrid', 16) + ' Planlar') +
      '</div>'
    const items = C.pieces
      .map(([name, ic, c], i) =>
        button(
          'part:' + i,
          I(i ? ic : 'X', 18) +
            '<span>' +
            name +
            '<small>' +
            (c ? c / 1000 + ' bin ₺' : 'Kaldır') +
            '</small></span>',
          v === i ? 'on' : '',
        ),
      )
      .join('')
    if (tab === 0)
      return '<div class="cvEdit">' + selected + '</div><div class="cvPieces">' + items + '</div>'
    if (tab === 1)
      return (
        '<div class="cvLooks">' +
        ['Mimari', 'Döşeme', 'Mobilya']
          .map((v, i) => {
            const k = ['style', 'fabric', 'decor'][i]
            return (
              '<div><span>' +
              v +
              '</span>' +
              picker(k, [C.styles, C.fabrics, C.furniture][i], p[k]) +
              '</div>'
            )
          })
          .join('') +
        '</div>'
      )
    if (tab === 2)
      return (
        '<div class="cvDock">' +
        gold('İskele · 72.000 ₺') +
        '<p>Bir kıyı parseli seç. İskele açık denize uzanır. Kara üzerindeki yapıyı korursun.</p>' +
        picker('pier', ['01', '02', '03', 'Yok'], p.pier < 0 ? 3 : p.pier) +
        '</div>'
      )
    const b = site()
    const q = C.operate(s, lot, p, b.rate, E.market(s))
    return (
      '<div class="cvDock">' +
      gold(
        (active() ? 'Bugün' : 'Taslak') + ' · ' + q.sold + '/' + q.rooms + ' oda · ' + tl(q.adr) + '/gece',
      ) +
      '<p>' +
      (b.live ? 'Tarife açık tesise de uygulanır.' : 'Açılış tarifeni seç.') +
      ' ' +
      (b.nights ? b.nights + ' gece · ' + money(b.net) : '') +
      '</p>' +
      picker('rate', ['−%19', 'Standart', '+%19'], b.rate + 1) +
      button('finance', 'Hesap dökümü ' + I('ChevronRight', 15), 'cvLink') +
      '</div>'
    )
  }
  function locate() {
    if (sim && !walk && !film)
      Array.from(pins.children).forEach((el, i) => {
        const pt = sim.point(i)
        el.style.transform = 'translate(' + Math.round(pt.x - 15) + 'px,' + Math.round(pt.y - 15) + 'px)'
      })
  }
  function draw() {
    const p = draft(),
      b = site(),
      q = C.operate(s, lot, p, b.rate, E.market(s)),
      cost = C.price(s, lot)
    sim?.occupancy(active() ? 1 + Math.min(10, Math.ceil(q.sold * 0.65)) : 0)
    root.classList.toggle('cvWalk', walk)
    root.classList.toggle('cvFilm', film)
    const tour = button('walk', I('Footprints', 18) + ' Gez', 'cvGo', !sim)
    byId('cvHead').innerHTML =
      tool(walk ? 'back' : 'exit', walk ? 'ArrowLeft' : 'X', urban!==undefined?(opts.fromCar?'Araca dön':'Yönetim kuruluna dön'):house?'Telefona dön':walk ? 'Tasarıma dön' : 'Otele dön') +
      (walk
        ? '<div>' +
          gold(session?'PROVA · '+E.calendar(s.day):floor ? (house||active()?'İÇ MEKÂN':'ÖN İZLEME') : active() ? 'TESİS TURU' : 'ÖN İZLEME') +
          '<strong>' +
          (floor ? levelName(floor) : C.lots[lot].name) +
          '</strong></div>'
        : button(
            'lots',
            '<span>' +
              gold('KIYI MİMARI') +
              '<strong>' +
              C.lots[lot].name +
              '</strong></span>' +
              I('ChevronDown', 16),
            'cvTitle',
          )) +
      (home?button('desk:life','Evden çık','cvGo'):walk
        ? button(
            floor ? 'levels' : 'jump',
            I(floor ? 'Layers' : 'Map', 17) + (floor ? ' Katlar' : ' Rota'),
            'cvGo',
          )
        : tool('help', 'CircleHelp', 'Nasıl oynanır?') + tour)
    byId('cvTools').innerHTML = sim
      ? film
        ? tool('film', 'ArrowLeft', 'Geri') +
          tool('light', ['Sun', 'Sunset', 'Moon'][sim.mode], 'Işığı değiştir') +
          button('shutter', I('Camera', 17) + ' Çek', 'cvGo')
        : tool('light', ['Sun', 'Sunset', 'Moon'][sim.mode], 'Işığı değiştir') +
          tool('film', 'Camera', 'Kartpostal çek') +
          (walk
            ? ''
            : tool('zoom', 'Plus', 'Yaklaş') +
              tool('out', 'Minus', 'Uzaklaş') +
              tool('reset', 'Focus', 'Ortala'))
      : ''
    if (!film && sim && !floor && wings(p).length)
      byId('cvTools').insertAdjacentHTML(
        'afterbegin',
        button('levels', I('Layers', 17) + ' Katlar', 'cvFloors'),
      )
    pins.innerHTML = walk
      ? ''
      : p.cells
          .map((v, j) =>
            button(
              'slot:' + j,
              sim
                ? v
                  ? cellNo(j)
                  : I('Plus', 15)
                : I(C.pieces[v][1], 16) + ' ' + cellNo(j) + ' ' + C.pieces[v][0],
              (slot === j ? 'on ' : '') + (!v ? 'vacant' : ''),
              false,
              cellNo(j) + ' · ' + C.pieces[v][0],
            ),
          )
          .join('')
    locate()
    if (walk) {
      if (!floor) levels = wings(p)
      status.innerHTML =
        '<div id="cvPad" aria-label="Yürümek için sürükle"><i></i></div><div id="cvAim"></div><div id="cvGuide"></div>'
      if (floor)
        status.insertAdjacentHTML(
          'beforeend',
          '<div class="cvStrip">' +
            [-1, ...floor.places.keys()]
              .map((i) => button('room:' + i, i < 0 ? 'Koridor' : floor.places[i]))
              .join('') +
            '</div>',
        )
      lastStep = ''
      deck.innerHTML = ''
    } else {
      status.innerHTML =
        '<div id="cvRead">' +
        (move >= 0
          ? 'Hedefe dokun · Yapılar yer değiştirir'
          : !sim
            ? '2B plan · 3B tur için WebGL 2 gerekli'
            : workDays()?'Şantiye · '+workDays()+' gün kaldı':q.rooms +
              ' oda &nbsp; · &nbsp; ' +
              (C.playable(p) ? money(q.net) + ' / gün' : 'Lobi ve konaklama ekle')) +
        '</div>'
      deck.innerHTML =
        picker('tab', ['Yapılar', 'Tasarım', 'İskele', 'İşletme'], tab, 'cvTabs') +
        '<div class="cvDesign">' +
        planTools(p) +
        '</div>' +
        '<div class="cvFoot"><span>' +
        gold(C.same(b.live, p) ? 'YATIRIM' : 'PROJE BEDELİ') +
        '<b>' +
        tl(C.same(b.live, p) ? b.spent : cost.total) +
        '</b></span>' +
        (C.same(b.live, p)
          ? active()
            ? call('enter', count() < 3 ? 'Tura başla' : 'Tesise gir', !sim)
            : call('close', 'Günü bitir')
          : call('review', 'Projeyi incele ' + I('ArrowRight', 17))) +
        '</div>'
    }
  }
  function summary(p, b, finance) {
    const quote = C.price(s, lot),
      d = C.operate(s, lot, p, b.rate, E.market(s)),
      now = C.same(b.live, p)
    const ok = C.playable(p)
    const bad = !p.cells.includes(1)
      ? 'Bir lobi yerleştir.'
      : !d.rooms
        ? 'En az bir otel bloğu veya villa yerleştir.'
        : b.opens > s.day
          ? 'Yapım sürüyor. Açılış ' + E.calendar(b.opens) + '.'
          : s.cash < quote.total
            ? 'Kasada ' + tl(quote.total - s.cash) + ' eksik.'
            : ''
    const plan=ok&&!now?C.feasibility(s,lot,E):null
    const notes = [
      d.front
        ? d.front + ' odanın deniz manzarası fiyatı yükseltiyor.'
        : 'Kıyıdaki ilk üç parsele oda koyarak fiyatı artır.',
      d.combo
        ? 'Bahçe ve havuz komşulukları talebe ' + E.number(Math.min(4, d.combo) * 3.2, 1) + ' puan ekliyor.'
        : 'Restoranı havuza, spa veya villayı bahçeye komşu yap.',
      d.noise ? 'Restoran yanındaki otel blokları gürültüden ' + d.noise * 4 + ' puan talep kaybediyor.' : '',
      d.stretch ? 'Tesis kalabalık. Havuz, restoran, spa veya iskele ekle.' : '',
      d.bonus ? 'Arsa avantajı etkin.' : C.lots[lot].special,
    ]
    return (
      (finance
        ? line('Toplam yatırım', tl(b.spent)) +
          line('İşletilen gece', b.nights) +
          line('Faaliyet sonucu', money(b.net)) +
          line('Tamamlanan denetim', b.checks) +
          (b.live && !now ? button('restore', 'İnşa edilen plana dön', 'cvWide') : '')
        : '') +
      (!now && !finance
        ? line('Arsa', b.paid ? 'Tapu sende' : tl(quote.land)) +
          line(b.live ? 'Yenileme' : 'Yapılar ve tasarım', tl(quote.work)) +
          line('Ödenecek', tl(quote.total)) +
          line('İşlem sonrası kasa', tl(s.cash - quote.total)) +
          (plan?'<h3>Açılıştan itibaren 30 gece</h3>'+plan.forecasts.map(r=>button('projectRate:'+r.rate,
            (r.rate===b.rate?'✓ ':'')+['Ekonomik','Dengeli','Premium'][1+r.rate]+' · '+r.sold+' oda-gece · '+money(r.net),'cvWide')).join('')+
            line('Kapalı dönem fırsat maliyeti',tl(plan.lost))+'<p>Tahmini işletme sonucu. Yatırım bedeli hariç. Seçilen tarife açık tesiste hemen uygulanır.</p>':'') +
          (bad
            ? '<p class="cvWarn">' + bad + '</p>'
            : '<p>' +
              E.calendar(s.day + quote.wait) +
              ' tarihinde açılır. ' +
              (b.live ? 'Yenileme boyunca otel kapalı kalır.' : '') +
              '</p>') +
          call(
            'build',
            b.live ? 'Yenilemeyi başlat' : b.paid ? 'İnşaatı başlat' : 'Arsayı al ve inşa et',
            !!bad,
          )
        : '') +
      (ok
        ? '<h3>' +
          (now && active() ? 'Bugünkü işletme' : 'Bugünkü pazarda taslak') +
          '</h3>' +
          line('Doluluk', d.sold + ' / ' + d.rooms) +
          line('Oda fiyatı', tl(d.adr)) +
          line('Gelir', tl(d.income)) +
          line('Gider', tl(d.expenses)) +
          line('Net sonuç', money(d.net)) +
          '<p>' +
          notes.filter(Boolean).join(' ') +
          '</p><h3>7 günlük tahmin</h3>' +
          Array.from({ length: 7 }, (_, k) => {
            const day = s.day + k,
              op = C.operate(s, lot, p, b.rate, E.market(s, day))
            return line(
              E.calendar(day),
              day < (now ? b.opens : s.day + quote.wait) ? 'Kapalı' : op.sold + ' oda · ' + money(op.net),
            )
          }).join('')
        : '') +
      (b.opens>s.day+1?button('expedite','İkinci ekip · 1 gün kazan · 45.000 ₺','cvWide',s.cash<45000):'')+
      button('cancel', 'Tasarıma dön', 'cvWide')
    )
  }
  function dialog(k) {
    sheet = k
    for (const el of [byId('cvHead'), stage, deck]) el.inert = !!k
    modal.hidden = !k
    if (!k) {
      modal.innerHTML = ''
      return
    }
    const p = draft(),
      b = site()
    let titleText,
      body = ''
    const deskOpen=/^(arrivals|resident)(:|$)/.test(k)
    if(deskOpen){
      titleText=''
      body=arrivalDesk(s,urban,button,k,session)
    }
    if(k==='cityRates'){titleText='Satış ofisi';body=house.rates()}
    if (k === 'help') {
      titleText = 'Kıyı Mimarı'
      body =
        '<p>Katlar ile lobiye, yönetim ofislerine ve konaklama katlarına geç. Oda adına dokunarak yürüyebilirsin.</p><p>Numaraya dokun, ardından yapı seç. Lobi tektir. Yeni bir yere koyarsan eski yapıyla yer değiştirir. Taşı düğmesiyle diğer yapıları da değiştirebilirsin.</p>' +
        '<p>Otel bloğunda her katta 3 oda, villada 2 oda bulunur. Planlar menüsünden kat ekleyebilirsin. Denize en yakın parseller 01, 02 ve 03. Bahçeye komşu villa veya spa, havuza komşu restoran daha fazla misafir çeker.</p>' +
        '<p>Kamera ile havadan veya yürürken kartpostal çek. Görüntüyü sürükleyerek çevir, iki parmakla yakınlaş. Gez ile seçtiğin planın içinde dolaş. Yön düğmesini sürükle veya zemine dokun. Rota menüsünden bir yapıya geçebilirsin.</p>' +
        '<p>Taslaklar otomatik kaydolur. Tapu ve inşaat için onay verdiğinde oyun kasandan ödeme alınır. Günleri otel ekranından ilerlet. Açılıştan sonra üç noktayı denetleyerek günlük 12.500 ₺ prim al.</p>' +
        '<p>Yenilemede taşınan her yapı 7.500 ₺, yıkılan her yapı 4.000 ₺. Eski yatırım iade edilmez. İşlem öncesi toplamı kontrol et.</p>'
    }
    if (k === 'lots') {
      titleText = 'Kıyı arsaları'
      body =
        line('Kasa', tl(s.cash)) +
        C.lots
          .map((x, i) => {
            const v = C.get(s, i)
            return button(
              'lot:' + i,
              gold(v.paid ? 'TAPU SENDE' : tl(x.land)) +
                '<strong>' +
                x.name +
                '</strong><span>' +
                x.special +
                '</span><span>' +
                (v.live
                  ? C.opened(s, i)
                    ? 'Açık · ' + money(C.operate(s, i, v.live, v.rate, E.market(s)).net) + ' / gün'
                    : 'Açılış ' + E.calendar(v.opens)
                  : 'Tasarla') +
                '</span>',
              'cvLand ' + (lot === i ? 'on' : ''),
            )
          })
          .join('') +
        (!b.paid ? button('deed', 'Yalnızca bu arsayı satın al', 'cvWide') : '')
    }
    if (k === 'deed') {
      titleText = 'Tapu onayı'
      body =
        line(C.lots[lot].name, tl(C.lots[lot].land)) +
        line('Kalan kasa', tl(s.cash - C.lots[lot].land)) +
        '<p>Yalnızca arsa bedelini ödersin. Taslağı daha sonra inşa edebilirsin.</p>' +
        call('buy', 'Tapuyu al', s.cash < C.lots[lot].land)
    }
    if(k==='studio'){
      titleText='Kat tasarımı'
      body=studio(s,lot,b,slot,button)
    }
    if (k === 'plans') {
      titleText = 'Başlangıç planları'
      body =
        '<p>Seçim taslağı değiştirir. Geri al düğmesi önceki taslağı getirir.</p>' +
        (p.cells.includes(2)?button('studio','Kat tasarımı · 2–5 kat','cvWide'):'')+
        C.templates
          .map((v, j) =>
            button('preset:' + j, v + ' · ' + C.design(C.preset(j), lot).rooms + ' oda', 'cvWide'),
          )
          .join('') +
        (b.live ? button('restore', 'İnşa edilen plana dön', 'cvWide') : '')
    }
    if (k === 'review' || k === 'finance') {
      titleText = k === 'review' ? 'Proje onayı' : 'İşletme defteri'
      body = summary(p, b, k === 'finance')
    }
    if (k === 'built') {
      titleText = 'İnşaat başladı'
      body =
        line(C.lots[lot].name, C.design(p, lot).rooms + ' oda') +
        line('Açılış', E.calendar(b.opens)) +
        line('Kasa', tl(s.cash)) +
        '<p>Açılış sabahına kadar gelir işlemez. İnşaat sürerken bitmiş tasarımını gezebilirsin.</p>' +
        call('walk', '3B ön izleme', !sim) +
        button('close', 'Gün kapanışına git', 'cvWide')
    }
    if (k === 'photo') {
      titleText = 'Kıyıdan bir anı'
      try {
        sim.capture()
        const name = C.lots[lot].name
        const photo = snapshot(canvas, { name, day: s.day }, 0)
        body =
          '<div class="cvPhoto">' +
          card('koy-' + (lot + 1) + '-gun-' + s.day, photo, name) +
          '</div><p>Görsele dokunarak indirebilir veya basılı tutarak kaydedebilirsin.</p>'
      } catch {
        body = '<p>Kartpostal kaydedilemedi. Görüntüyü telefonunun ekran görüntüsü ile saklayabilirsin.</p>'
      }
      body += button('cancel', 'Kameraya dön', 'cvWide')
    }
    if(house && (k==='concierge'||k.startsWith('extra:'))){
      titleText='Özel istek'
      body=house.enquiry(k==='concierge'?undefined:Number(k.split(':')[1]))
    }
    if(house && k==='levels'){
      titleText='Kat rehberi'
      body=house.directory()
    } else if (k === 'levels') {
      levels = wings(p)
      titleText = 'Kat rehberi'
      body =
        button('dinner', I('Utensils', 17) + ' Akşam servisi', 'cvWide') +
        button('duty', I('Users', 17) + ' Karşılama vardiyası', 'cvWide') +
        '<p>Bir kata gir. Üstteki oda adlarına dokunarak koridordan yürü veya yön kolunu kullan.</p>' +
        levels
          .map((f, j) =>
            button(
              'level:' + j,
              '<strong>' + levelName(f) + '</strong><span>' + f.places.join('  ·  ') + '</span>',
              'cvLand ' + (f.slot === floor?.slot && f.level === floor?.level ? 'on' : ''),
            ),
          )
          .join('') +
        (floor ? button('grounds', 'Bahçeye çık', 'cvWide') : '')
    }
    if (k === 'sales') {
      titleText = 'Satış müdürü'
      body =
        '<p>' +
        (active()
          ? 'Bugünkü tarifeyi seç.'
          : 'Açılış tarifesini seç. Değişiklik varsa aynı arsadaki açık tesise de uygulanır.') +
        '</p>' +
        ['Ekonomik · −%19', 'Standart', 'Yüksek · +%19']
          .map((v, j) => {
            const d = C.operate(s, lot, p, j - 1, E.market(s))
            return button(
              'tariff:' + j,
              '<strong>' +
                v +
                '</strong><span>' +
                tl(d.adr) +
                ' / gece · ' +
                d.sold +
                '/' +
                d.rooms +
                ' oda</span><span>Günlük net ' +
                money(d.net) +
                (b.rate === j - 1 ? ' · Seçili' : '') +
                '</span>',
              'cvLand ' + (b.rate === j - 1 ? 'on' : ''),
            )
          })
          .join('') +
        button('cancel', 'Ofise dön', 'cvWide')
    }
    if (k === 'manager') {
      titleText = 'Genel müdür'
      body =
        line('Grup kasası', tl(s.cash)) +
        line('Yatırım', tl(b.spent)) +
        line('Faaliyet sonucu', money(b.net)) +
        line('Denetim turu', b.checks + ' kez') +
        '<h3>7 günlük görünüm</h3><p>' +
        (active() ? 'İşletmedeki otelin tahmini.' : 'Bu taslağın açık olduğu varsayımıyla hesaplanır.') +
        '</p>' +
        Array.from({ length: 7 }, (_, j) => {
          const d = C.operate(s, lot, p, b.rate, E.market(s, s.day + j))
          return line(E.calendar(s.day + j), d.sold + ' oda · ' + money(d.net))
        }).join('') +
        button('cancel', 'Ofise dön', 'cvWide')
    }
    if (k === 'jump') {
      titleText = 'Tesis rotası'
      body =
        button('reef', I('Waves', 18) + ' Resif Kulübü', 'cvWide') +
        '<p>Doğrudan bir noktaya geç veya ekranı sürükleyerek etrafa bak. Yürümek için zemine dokun.</p>' +
        [...p.cells, 8]
          .map((v, j) =>
            v
              ? button('jumpTo:' + j, I(j === 9 ? 'Anchor' : C.pieces[v][1], 18) + title(p, j), 'cvWide')
              : '',
          )
          .join('')
    }
    modal.innerHTML =
      '<article class="'+(deskOpen?'keyPanel':'')+'"><div class="cvSheet">' +
      gold(urban!==undefined?(session?'PROVA · ':'')+house.name+(deskOpen?' · RESEPSİYON':''):house?'MAREA • ANA OTEL':C.lots[lot].name) +
      tool(session?.days===3?'endPractice':'cancel', 'X', 'Kapat') +
      '</div><h2>' +
      titleText +
      '</h2>' +
      body +
      '</article>'
    modal.firstChild.scrollTop = 0
    if(deskOpen){
      for(const area of modal.querySelectorAll('.keyChoices,.keyList')){
        const focus=area.querySelector('.inFocus')
        if(!focus)continue
        const rect=focus.getBoundingClientRect(),box=area.getBoundingClientRect()
        area.scrollLeft+=Math.max(0,rect.right-box.right+1)
        area.scrollTop+=Math.max(0,rect.bottom-box.bottom+1)
      }
    }
  }
  function quit(next = '') {
    ctrl.abort()
    sim?.dispose()
    root.remove()
    byId('app').inert = false
    opts.leave(next)
  }
  function tour(i) {
    floor = null
    walk = i >= 0
    film = false
    move = -1
    sim.view(i)
    draw()
    if (walk) message('Sürükle ve bak · Zemine dokun ve yürü')
  }
  function act(key) {
    const [a, v] = key.split(':'),
      i = Number(v),
      p = C.copy(draft()),
      b = site()
    if(a==='studio'||a==='block'){
      if(a==='block'&&p.cells[i]===2)slot=i
      if(p.cells[slot]!==2)slot=p.cells.indexOf(2)
      return dialog('studio')
    }
    if(a==='height'&&resize(p,slot,i)){
      change(p)
      return dialog('studio')
    }
    if(a==='penthouse'){
      levels=wings(p)
      const dest=levels.map(f=>f.slot).lastIndexOf(slot)
      if(!sim||dest<0)return message('3B tur için WebGL 2 gerekli.')
      dialog('')
      act('level:'+dest)
      act('room:2')
      return
    }
    if (
      ['levels', 'sales', 'manager', 'finance', 'review', 'deed', 'plans', 'help', 'lots', 'jump'].includes(a)
    )
      return dialog(a)
    if(house) {
      if(urban!==undefined){
        function refreshDesk(mode){
          house=cityHouse(s,urban,button,session)
          levels=house.levels
          act('level:0')
          opts.chime(true)
          dialog(mode)
        }
        if(session?.days===3&&a==='issue')return dialog('resident')
        if(session&&['back','exit','endPractice','returnCar'].includes(a))return quit('apps')
        if(a==='arrivals'||a==='resident')return dialog(key)
        if(a==='issue'){
          const slot=Number(key.split(':')[2]),lot=s.city.plots[urban]
          const before=lot.keys
          const paid=premium(i,urban,slot,house.q.rooms)>0
          if(!checkIn(s,urban,E.market(s),i,slot,paid))return dialog('arrivals')
          if(!opts.save()){
            if(before)lot.keys=before
            else delete lot.keys
            return dialog('arrivals')
          }
          if(session)session.admitted++
          return refreshDesk('resident:'+i)
        }
        if(a==='follow'){
          const at=levels.findIndex(f=>f.units?.some(r=>r.guest===i))
          if(at<0)return dialog('resident')
          act('level:'+at)
          return act('room:'+levels[at].units.findIndex(r=>r.guest===i))
        }
        if(session&&a==='nightShift'&&i===s.day){
          if(session.days>=3)return quit('apps')
          E.advance(s)
          const last=s.city.plots[urban].lastNight
          session.extra+=last.extra
          session.out=last.out
          session.last=last.net
          session.days++
          session.total+=last.net
          session.departures+=last.out
          if(session.days<3)E.choose(s,2)
          return refreshDesk('resident')
        }
        if(a==='returnCar'||(a==='back'&&opts.fromCar))return quit('parkCity:'+urban)
        if(a==='back'||a==='exit')return quit('board')
        if(a==='cityRates')return dialog('cityRates')
        if(a==='cityPrice'&&[0,1,2].includes(i)&&s.city.plots[urban].price!==i-1){
          const before=s.city.plots[urban].price
          if(!transact(s,urban+5,'rate',i,E))return
          if(!opts.save()){s.city.plots[urban].price=before;return}
          return refreshDesk('cityRates')
        }
      }
      if(a==='back'||a==='exit')return quit(home?'life':'phone')
      if(a==='desk')return quit(v)
      if(a==='locate'){
        const dest=house.arrive()
        if(dest){act('level:'+dest[0]); act('room:'+dest[1])}
        return
      }
      if(a==='concierge')return dialog('concierge')
      if(a==='selectExtra')return dialog('extra:'+i)
      if(a==='sellExtra'){
        dialog('')
        const result=house.sell(i,Number(key.split(':')[2]))
        if(result){ opts.save();opts.chime(true);lastStep='';message(result.reason+' · '+money(result.delta)) }
        return
      }
    }
    if(a==='revenue')return quit('lab')
    if (a === 'dinner') return quit('dinner')
    if (a === 'duty') return quit('duty:' + lot)
    if (a === 'reef') return quit('reef:' + lot)
    if (a === 'cancel') return dialog('')
    if (sheet) dialog('')
    if (a === 'exit' || a === 'close') return quit(a === 'close' ? 'close' : '')
    if (a === 'level') {
      floor = levels[i]
      walk = true
      film = false
      move = -1
      if(house){
        byId('cvMessage').hidden=true;toastTime=0
        visitors=(floor.units||[]).flatMap((r,index)=>r.occupied&&!r.pending&&!r.stay?.visit?[{room:{no:r.no,index},g:{id:r.stay?.id??r.visitor??((+r.no+s.day)%6)}}]:[])
        sim.inside(floor,floor.venue?(opts.venue??1):home||floor.office?1:-1,!home,[],visitors)
        draw()
        return
      }
      const shift = active() && b.shift?.day === s.day ? schedule(p, s.day, lot) : null
      visitors = b.shift?.recovery ? visitEvents(b,s.day,lot) : shift ? review(shift, b.shift.moves).events : []
      sim.inside(floor, floor.office ? 1 : -1, active(), shift?.rooms, visitors)
      byId('cvMessage').hidden = true
      draw()
      return
    }
    if(a==='recover' && floor && active()){
      const no=floor.places[location(floor,sim.pos)]
      if(!recover(s,lot,no,E))return message('Telafi yapılamadı. Kasayı ve servisi kontrol et.')
      visitors=visitEvents(b,s.day,lot)
      lastStep=''
      opts.save()
      opts.chime(true)
      return message(no+' · Misafir memnuniyeti +2 ★')
    }
    if (a === 'room') {
      sim.corridor(i)
      return
    }
    if (a === 'tariff') {
      C.edit(s, lot, p)
      site().rate = i - 1
      opts.save()
      opts.chime()
      return dialog('sales')
    }
    if (a === 'grounds') return tour(floor.slot)
    if (a === 'tab') {
      move = -1
      tab = i
    }
    if (a === 'slot') {
      slot = i
      if (move !== -1) {
        const j = move
        move = -1
        swap(p,i,j)
        return change(p)
      }
      tab = 0
    }
    if (a === 'move') move = move < 0 ? slot : -1
    if (a === 'part') {
      move = -1
      if(i===2&&p.cells[slot]===2)return dialog('studio')
      C.place(p, slot, i)
      return change(p)
    }
    if (a === 'pier') {
      p.pier = i === 3 ? -1 : i
      return change(p)
    }
    if (['style', 'fabric', 'decor'].includes(a)) {
      p[a] = i
      return change(p)
    }
    if (a === 'restore' || a === 'preset') {
      move = -1
      tab = 0
      return change(a === 'restore' ? C.copy(b.live) : C.preset(i))
    }
    if (a === 'undo' || a === 'redo') {
      const [from, to] = a === 'undo' ? [undo, redo] : [redo, undo]
      move = -1
      if (from[lot].length) {
        to[lot].push(p)
        return change(from[lot].pop(), false)
      }
    }
    if (a === 'lot') {
      lot = i
      slot = 7
      move = -1
      tab = 0
      sim?.reset()
      rebuild()
    }
    if (a === 'rate') {
      C.edit(s, lot, p)
      site().rate = i - 1
      opts.save()
    }
    if(a==='projectRate'&&[-1,0,1].includes(i)){
      C.edit(s,lot,p)
      site().rate=i
      opts.save()
      draw()
      return dialog('review')
    }
    if(a==='expedite'&&C.accelerate(s,lot,E)){opts.save();rebuild();draw();return dialog('finance')}
    if (a === 'buy' || a === 'build') {
      if (C.build(s, lot, a === 'buy', E)) {
        opts.save()
        opts.chime(true)
        draw()
        if (a === 'build') {rebuild();return dialog('built')}
        message('Tapu sende')
      } else message('İşlem yapılamadı. Kasa ve proje durumunu kontrol et.')
      return
    }
    if (a === 'enter') return tour(target() ?? p.cells.indexOf(1))
    if (a === 'walk')
      return tour(tab === 2 ? 9 : p.cells[slot] ? slot : p.cells.includes(3) ? p.cells.indexOf(3) : 9)
    if (a === 'back') return tour(-1)
    if (a === 'jumpTo') return tour(i)
    if (a === 'guide') {
      if (!sim.go(target())) message('Rota menüsünden hedefe geçebilirsin.')
      return
    }
    if (a === 'inspect') {
      if (active() && distance() < 1.09 && C.inspect(s, lot, target(), E)) {
        opts.chime(true)
        opts.save()
        message(count() === 3 ? 'Tur tamam · +12.500 ₺ ve +0,025 puan' : 'Kontrol tamam')
      }
      return
    }
    if (a === 'light') sim.light((sim.mode + 1) % 3)
    if (a === 'zoom' || a === 'out') sim.scale(a === 'zoom' ? 1.22 : 1 / 1.22)
    if (a === 'reset') sim.reset()
    if (a === 'shutter') return dialog('photo')
    if (a === 'film') {
      film = !film
      sim.camera(film)
      byId('cvMessage').hidden = true
    }
    draw()
  }
  function distance() {
    if (count() >= 3) return Infinity
    const p = landing(target(), draft())
    return Math.hypot(sim.pos.x - p.x, sim.pos.z - p.z)
  }
  function route() {
    if (floor) {
      const j = location(floor, sim.pos),
        key = 'floor' + j + sim.walking
      if (lastStep === key) return
      lastStep = key
      root.querySelectorAll('.cvStrip button').forEach((el, k) => el.classList.toggle('on', k === j + 1))
      if(house&&!sim.walking){
        byId('cvGuide').innerHTML=house.guide(floor,sim.pos)
        return
      }
      byId('cvGuide').innerHTML = sim.walking
        ? gold('Yürüyor…')
        : j < 0
          ? button('levels', I('Layers', 16) + ' Asansör', 'cvGo')
          : floor.office
            ? button(
                ['sales', 'grounds', 'manager'][j],
                ['Fiyatları yönet', 'Bahçeye çık', 'Raporu incele'][j],
                'cvGo',
              )
            : button('room:-1', 'Koridora dön', 'cvGo')
      if(floor.office && j===0 && !sim.walking)
        byId('cvGuide').insertAdjacentHTML('beforeend',button('revenue','Ana otel · 90 gün','cvGo cvDoor'))
      const staying = visitors.find((e) => e.room.no === floor.places[j])
      if (staying && !sim.walking)
        byId('cvGuide').insertAdjacentHTML(
          'beforeend',
          '<div class="duVisitor">' + cast[staying.g.id].name + ' · ' + staying.stars + ' ★</div>',
        )
      if(staying && staying.stars<5 && !sim.walking && !site().shift.recovery && s.supper?.plan.day!==s.day &&
          visitEvents(site(),s.day,lot).length)
        byId('cvGuide').insertAdjacentHTML('beforeend',button('recover',(staying.match?'İkram':kits[staying.g.kit])+' · 1.200 ₺','cvGo cvDoor',s.cash<1200))
      if (floor.office && j === 1 && !sim.walking)
        byId('cvGuide').insertAdjacentHTML(
          'beforeend',
          button('dinner', I('Utensils', 17) + ' Akşam servisi', 'cvWide') +
            button('duty', I('Users', 17) + ' Karşılama', 'cvGo cvDoor'),
        )
      return
    }
    const arrived = active() && distance() < 1.09,
      done = count() === 3
    const door = sim.walking
      ? -1
      : levels.findIndex((f) => {
          if (f.level) return false
          const p = landing(f.slot, draft())
          return Math.hypot(sim.pos.x - p.x, sim.pos.z - p.z) < 2.4
        })
    const key = (active() && !done ? count() + ' ' + arrived + ' ' + sim.walking : 'idle') + '/' + door
    if (lastStep === key) return
    lastStep = key
    byId('cvGuide').innerHTML =
      active() && !done
        ? button(
            arrived ? 'inspect' : 'guide',
            I(arrived ? 'Check' : 'Navigation', 15) +
              (count() + 1) +
              '/3 · ' +
              title(draft(), target()) +
              (arrived ? ' · Denetle' : sim.walking ? ' · Yürüyor' : ' · Yürü'),
            'cvGo',
          )
        : gold(active() ? 'Bugünkü tur tamam' : 'ÜCRETSİZ ÖN İZLEME')
    if (door >= 0)
      byId('cvGuide').insertAdjacentHTML(
        'beforeend',
        button('level:' + door, I('ArrowUpRight', 17) + levels[door].name + ' · İçeri gir', 'cvGo cvDoor'),
      )
  }
  listen(root, 'click', (e) => {
    e.stopPropagation()
    const v = e.target.closest('[data-cove]')
    if (v && !v.disabled) act(v.dataset.cove)
    else if (e.target === modal) dialog('')
  })
  const pointers = new Map()
  const gap = () => {
    const [a, b] = pointers.values()
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  function pad(e) {
    const el = byId('cvPad')
    if (!el) return
    const r = el.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      z = e.clientY - r.top - r.height / 2,
      l = Math.max(31, Math.hypot(x, z))
    axes.x = x / l
    axes.z = z / l
    el.firstChild.style.transform = 'translate(' + axes.x * 31 + 'px,' + axes.z * 31 + 'px)'
  }
  listen(stage, 'pointerdown', (e) => {
    if (!sim || e.target.closest('button')) return
    if (e.target.closest('#cvPad')) {
      touch = e.pointerId
      pad(e)
      stage.setPointerCapture(touch)
      return
    }
    stage.setPointerCapture(e.pointerId)
    const pt = { x: e.clientX, y: e.clientY, drag: 0 }
    pointers.set(e.pointerId, pt)
    if (pointers.size > 1) for (const v of pointers.values()) v.drag = 99
  })
  listen(stage, 'pointermove', (e) => {
    if (touch === e.pointerId) return pad(e)
    const v = pointers.get(e.pointerId)
    if (!v) return
    const dx = e.clientX - v.x,
      dy = e.clientY - v.y,
      g = pointers.size === 2 ? gap() : 0
    v.x = e.clientX
    v.y = e.clientY
    v.drag += Math.hypot(dx, dy)
    if (g > 1 && !walk) sim.scale(gap() / g)
    else if (pointers.size === 1 && v.drag > 4) sim.steer(dx, dy)
  })
  function release(e) {
    if (e.pointerId === touch) {
      touch = null
      axes.x = axes.z = 0
      const el = byId('cvPad')
      if (el) el.firstChild.style.transform = ''
    }
    const v = pointers.get(e.pointerId)
    pointers.delete(e.pointerId)
    if (e.type === 'pointerup' && v && v.drag <= 4 && !film) {
      const r = canvas.getBoundingClientRect(),
        slot = sim.tap(v.x - r.left, v.y - r.top)
      if (!walk && slot >= 0) act('slot:' + slot)
    }
  }
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(stage, k, release)
  listen(canvas, 'wheel', (e) => {
    if (sim && !walk) sim.scale(Math.exp(-e.deltaY * 0.001))
  })
  listen(window, 'keydown', (e) => {
    if (e.repeat) return
    if (e.key === 'Escape') act(sheet ? 'cancel' : film ? 'film' : walk ? 'back' : 'exit')
    else pressed[e.code] = true
  })
  listen(window, 'keyup', (e) => delete pressed[e.code])
  function stopTouch() {
    pointers.clear()
    touch=null
    const pad=byId('cvPad')
    if(pad)pad.firstChild.style.transform=''
    pressed = {}
    axes.x = axes.z = 0
  }
  listen(window,'blur',stopTouch)
  listen(document,'visibilitychange',stopTouch)
  if(!house)draw()
  if (opts.room && sim) {
    levels = wings(draft())
    const j = levels.findIndex((f) => f.places.includes(opts.room))
    if (j >= 0) {
      act('level:' + j)
      act('room:' + floor.places.indexOf(opts.room))
    }
  }
  if(house){
    levels=house.levels
    if(sim){
      const k=opts.targetRoom===undefined?-1:levels.findIndex(f=>f.units?.some(r=>r.no===opts.targetRoom))
      act('level:'+(opts.venue===undefined?Math.max(0,k):levels.findIndex(f=>f.venue)))
      if(k>=0)act('room:'+levels[k].places.indexOf(opts.targetRoom))
      if(session)dialog('arrivals')
    }
    else {quit('phone');opts.unavailable?.();return null}
  }
  if (opts.foyer) {
    levels = wings(draft())
    if (!sim) message('İç mekân için WebGL 2 gerekiyor.')
    else if (levels[0]?.office) act('level:0')
    else message('Taslağında lobi yok. Boş bir parsel seçip lobi ekle.')
  }
  return (dt) => {
    if (toastTime > 0 && (toastTime -= dt) <= 0) byId('cvMessage').hidden = true
    if (!sim || sheet) return
    const keys = (a, b) => Number(!!pressed[a] || !!pressed[b])
    try {
      sim.frame(dt, {
        x: axes.x + keys('KeyD', 'ArrowRight') - keys('KeyA', 'ArrowLeft'),
        z: axes.z + keys('KeyS', 'ArrowDown') - keys('KeyW', 'ArrowUp'),
      })
    } catch (e) {
      console.error(e)
      if(house){quit('phone');return}
      fallback()
      film = false
      draw()
      return
    }
    if (walk) route()
    else locate()
  }
}
