import * as E from './engine.js'
import * as D from './district.js'
import * as R from './streets.js'
import { icon as I } from './icons.js'
import { buildTown } from './bodrum.js'
import { engineSound } from './marina.js'
const cash = E.money
const btn = (act, label, cls = 'secondary', disabled = false) =>
  '<button data-road="' +
  act +
  '" class="action ' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  label +
  '</button>'
const ico = (act, name, label, cls = '') =>
  '<button data-road="' +
  act +
  '" class="roadIcon ' +
  cls +
  '" aria-label="' +
  label +
  '">' +
  I(name, 20) +
  '</button>'
const row = (l, v) => '<div class="line"><span>' + l + '</span><b>' + v + '</b></div>'
const p = (t) => '<p>' + t + '</p>'
const tag = (t) => '<small>' + t + '</small>'
const group = (t) => '<div class="roadGroup">' + t + '</div>'
const card = (t) => '<div class="roadBox">' + t + '</div>'
const title = (k, v) => tag(k) + '<h2>' + v + '</h2>'
const place = (i) => R.places[i][0]
function map(spot, r, large = false) {
  const dots = R.places
    .map(([name, , x, z], i) =>
      large
        ? '<button data-road="go:' +
          i +
          '" aria-label="' +
          name +
          '" style="left:' +
          ((x + 170) / 340) * 100 +
          '%;top:' +
          ((z + 246) / 268) * 100 +
          '%" class="' +
          (i === spot ? 'here' : '') +
          '">' +
          I(R.places[i][4], 16) +
          '</button>'
        : '',
    )
    .join('')
  return (
    '<div class="townMap ' +
    (large ? 'large' : 'mini') +
    '"><svg viewBox="-170 -246 340 268"><path d="M-170 11H170V22H-170Z" fill="#319da6"/><path d="M-144 0H144V-224H-144ZM0 -224V0M-144 -112H144" fill="none" stroke="#b1d2d0" stroke-width="8"/>' +
    (r
      ? '<polyline points="' +
        r.path.points.map(([x, z]) => x + ',' + z).join(' ') +
        '" stroke="#ffce78" stroke-width="10" stroke-linejoin="round" fill="none"/><circle r="15" fill="#ffbd66" cx="' +
        R.places[r.to][2] +
        '" cy="' +
        R.places[r.to][3] +
        '"/><g id="carDot"><path d="M0 -21 L15 16 L0 10 L-15 16Z" fill="white" stroke="#043743" stroke-width="4"/></g>'
      : '') +
    '</svg>' +
    dots +
    '</div>'
  )
}
function options(s, spot, lot, i) {
  const c = D.town(s),
    l = c.plots[i],
    a = D.auction(s, i, E)
  const heading = title('PARSEL 0' + (i + 1) + '  /  ' + lot.size.toLocaleString('tr-TR') + ' m²', lot.name)
  if (spot === 4 && l.paid)
    return heading + row('Tapu sende', cash(l.paid)) + btn('go:' + (i + 5), 'Arsaya git')
  if (!l.paid) {
    if (spot !== 4)
      return (
        heading +
        p('Belediye bu arsa için kapalı teklif alıyor. Bu tur ' + a.end + '. günün sonunda kapanıyor.') +
        btn('go:4', 'Belediyeye git')
      )
    if (l.bid === a.round)
      return (
        heading +
        row('Bu turu ' + E.rivals[a.top.id] + ' aldı', cash(a.top.amount)) +
        p('Yeni teklif dönemi ' + (a.end + 1) + '. gün başlıyor.')
      )
    return (
      heading +
      row('Taban fiyat', cash(lot.floor)) +
      (c.intel === a.round
        ? row('En yüksek rakip teklifi', cash(a.top.amount))
        : p('Rakip teklifini öğrenmek için Değirmenler’e uğra.')) +
      group(a.bids.map((b, k) => btn('ask:bid:' + k + ':' + i, cash(b), 'secondary', s.cash < b)).join(''))
    )
  }
  if (!l.plan)
    return (
      heading +
      p('İnşaat bedeli bugün ödenir. Açılıştan sonra tarifeyi değiştirebilirsin.') +
      D.projects
        .map((b, k) =>
          card(
            '<h3>' +
              b.name +
              '</h3>' +
              row(b.n + ' oda · ' + b.wait + ' gün', cash(b.cost)) +
              btn('ask:build:' + k, 'İnşaatı seç', 'secondary', s.cash < b.cost),
          ),
        )
        .join('')
    )
  const hotel = D.projects[l.plan - 1]
  if (l.open > s.day)
    return (
      heading +
      row(hotel.name, hotel.n + ' oda') +
      p('Açılışa ' + (l.open - s.day) + ' gün kaldı. İnşaatın ilerlemesi için otelde günü bitir.')
    )
  const q = D.lotQuote(s, i, E.market(s))
  return (
    heading +
    row(hotel.name, q.sold + ' / ' + hotel.n + ' oda') +
    row('Gecelik fiyat', cash(q.rate)) +
    row('Bugünkü faaliyet kârı', cash(q.profit)) +
    p('Tarife bugünden itibaren geçerli. Fiyatı artırırsan talep düşebilir.') +
    group(
      ['−%18', 'Baz fiyat', '+%18']
        .map((label, k) => btn('pay:rate:' + k, label, l.price === k - 1 ? 'primary' : 'secondary'))
        .join(''),
    )
  )
}
function venue(s, spot) {
  const c = D.town(s)
  if (spot === 1)
    return (
      title('MARİNA  /  YAT PAZARI', 'Filon') +
      p('Her alım kalıcı. Tersane yükseltmelerin tüm yatlarda geçerli.') +
      D.fleet
        .map((b, k) =>
          card(
            '<h3>' +
              b.name +
              '</h3>' +
              row('Kapasite', b.capacity + 2 * (s.sea?.mods[0] || 0) + ' yolcu') +
              row('Kişi başı ek gelir', cash(b.premium)) +
              (k === c.yacht
                ? tag('AKTİF YAT')
                : c.fleet[k]
                  ? btn('pay:yacht:' + k, 'Aktif yat yap')
                  : btn('ask:yacht:' + k, 'Satın al · ' + cash(b.price), 'secondary', b.price > s.cash)),
          ),
        )
        .join('') +
      btn('sea', 'Mavi Rota’ya geç', 'primary')
    )
  if (spot === 2 || spot === 3) {
    const i = spot - 2,
      price = E.market(s).competitors[i],
      left = c.partners[i] ? 4 + c.partners[i] - s.day : 0
    return (
      title('RAKİP OTEL  /  SATIŞ OFİSİ', place(spot)) +
      row('Bugünkü rakip fiyatı', cash(price)) +
      row('Senin bahçe odan', cash(E.quote(s).rates[0])) +
      row('İş birliği seviyesi', c.rep[i] + ' / 10') +
      p(
        'Otel dolduğunda misafirlerini dört gece boyunca Marea’ya yönlendirir. Talep artışı ilişki seviyenle büyür. Boş oda yoksa satış artmaz.',
      ) +
      (left > 0
        ? row('Anlaşma aktif', left + ' gece kaldı')
        : c.declined[i] === s.day
          ? p('Bugünkü teklif reddedildi. Yarın yeniden görüşebilirsin.')
          : p('Düşük teklifi kabul etmezlerse ücret ödemezsin. Aynı gün yeniden teklif veremezsin.') +
            btn('ask:partner:1', 'Anlaşmayı imzala · 28.000 ₺', 'primary', s.cash < 28000) +
            btn('ask:partner:0', 'Pazarlık et · 12.000 ₺', 'secondary', s.cash < 12000))
    )
  }
  if (spot === 4)
    return (
      title('BELEDİYE  /  ' + D.roundOf(s.day) + '. TUR', 'Arsa ihaleleri') +
      p(
        'Her parselde üç günde bir tek kapalı teklif verebilirsin. En yüksek teklifi geçersen tapu hemen senin. Eşitlikte rakip kazanır. Kaybedersen ödeme yapmazsın.',
      ) +
      D.parcels.map((l, i) => card(options(s, 4, l, i))).join('')
    )
  if (spot >= 5 && spot <= 7) return options(s, spot, D.parcels[spot - 5], spot - 5)
  if (spot === 8)
    return (
      title('KALE MEYDANI', 'Üretici pazarı') +
      p(
        'Yerel üreticiden beş günlük alım yap. Marea Bodrum’un misafire bağlı hizmet giderleri %17 azalır. Düşük dolulukta zarar edebilirsin.',
      ) +
      (c.supply && s.day - c.supply < 5
        ? row('Tedarik aktif', c.supply + 5 - s.day + ' gün')
        : row('Bugün tahmini tasarruf', cash(Math.round(E.quote(s).serviceCost * 0.17))) +
          btn('ask:source:0', '5 gün için anlaş · 18.000 ₺', 'primary', s.cash < 18000))
    )
  return (
    title('DEĞİRMENLER  /  EMLAKÇI', 'Piyasadan haberler') +
    p('Emlakçı bu turdaki en yüksek teklifleri paylaştı. Belediye ekranında da görebilirsin.') +
    D.parcels
      .map((l, i) => row(l.name, c.plots[i].paid ? 'Tapu sende' : cash(D.auction(s, i, E).top.amount)))
      .join('') +
    btn('go:4', 'Belediyeye git', 'primary')
  )
}
const actions = [
  'Otele gir',
  'Yat pazarına gir',
  'Satış müdürüyle görüş',
  'Satış müdürüyle görüş',
  'İhaleleri incele',
  'Arsayı incele',
  'Arsayı incele',
  'Arsayı incele',
  'Üreticiyle görüş',
  'Rakip tekliflerini gör',
]
function overview(s, spot) {
  const c = D.town(s)
  return (
    title('BODRUM  /  ' + E.calendar(s.day), 'Nereye gidelim?') +
    map(spot, null, true) +
    group(
      R.places
        .map(
          ([name, kind, x, z, icon], i) =>
            '<button data-road="go:' +
            i +
            '" class="roadPlace ' +
            (spot === i ? 'current' : '') +
            '">' +
            I(icon, 17) +
            '<span>' +
            name +
            '<em>' +
            (spot === i ? 'Buradasın' : kind + (c.visits & (1 << i) ? '  ✓' : '')) +
            '</em></span></button>',
        )
        .join(''),
    ) +
    row('Ziyaret edilen durak', c.visits.toString(2).split('1').length - 1 + ' / 10') +
    row('VIP transferleri', c.trips) +
    row('Şehir otelleri · birikmiş net', cash(c.net)) +
    p(
      c.visits === 1023
        ? 'Bakır rengi otomobil açıldı.'
        : '10 durağı da gör, sonraki şehir gezinde bakır rengi otomobili aç.',
    )
  )
}
export function drive(s, opts) {
  const root = document.createElement('section')
  root.id = 'drive'
  root.innerHTML =
    '<canvas aria-label="Bodrum sokakları"></canvas><div id="streetHUD"></div><div id="cityPanel"></div>'
  document.body.appendChild(root)
  const $ = (id) => root.querySelector('#' + id)
  const hud = $('streetHUD'),
    panel = $('cityPanel')
  const app = document.getElementById('app')
  app.inert = true
  let mode = s.minute >= 1170 ? 2 : s.minute >= 1020 ? 1 : 0
  let world
  function load() {
    world?.dispose()
    const canvas = document.createElement('canvas')
    canvas.setAttribute('aria-label', 'Bodrum sokakları')
    root.querySelector('canvas').replaceWith(canvas)
    try {
      world = buildTown(canvas, s, mode)
    } catch (e) {
      close('')
      throw e
    }
  }
  let spot = [5,6,7].includes(opts.parked)?opts.parked:0,
    r = null,
    view = 0,
    t = 0,
    closed = false,
    page = '',
    message = '',
    confirm = '',
    lastInfo = ''
  let state = R.sample(R.pathFor(R.shortest(spot,spot?0:1)), 0)
  const sound = engineSound(opts.ac)
  const held = new Map(),
    controller = new AbortController()
  const listen = (el, name, fn) => el.addEventListener(name, fn, { signal: controller.signal })
  function close(link = '') {
    if (closed) return
    closed = true
    controller.abort()
    held.clear()
    sound(-1)
    world?.dispose()
    root.remove()
    app.inert = false
    opts.leave(link)
  }
  function depart(id, vip = false) {
    if (id === spot) {
      draw('park')
      return
    }
    if (!R.places[id]) return
    r = vip === 'roam' ? R.roam(spot, s.day) : R.startDrive(spot, id, s.day, vip)
    view = 0
    message = ''
    state = R.sample(r.path, 0)
    draw('road')
  }
  function draw(next) {
    held.clear()
    page = next
    root.dataset.screen = page
    lastInfo = ''
    if (page !== 'road') sound(0)
    hud.innerHTML =
      page === 'road'
        ? '<div class="roadTop">' +
          ico('pause', 'Pause', 'Duraklat') +
          '<div id="routeStatus"><b id="streetTarget">' +
          place(r.to) +
          '</b><span id="guide"></span></div>' +
          '<div class="roadGear"><button data-road="gear" class="roadIcon" aria-label="İleri veya geri vites">D</button>'+
          ico('cam', 'Camera', 'Kamerayı değiştir') + '</div>' +
          '</div>' +
          map(spot, r) +
          (r.roam ? '<button id="pullOver" data-road="stop"></button>' : '') +
          '<div id="dials"><b id="kph"></b><span id="comfort"></span></div><div class="pedals"><div>' +
          ico('left', 'ArrowLeft', 'İlk kavşakta sola') +
          ico('right', 'ArrowRight', 'İlk kavşakta sağa') +
          '</div><div>' +
          ico('brake', 'ChevronsRight', 'Fren') +
          ico('gas', 'FastForward', 'Gaz') +
          '</div></div><button id="cruise" data-road="cruise">Hız sabit</button>'
        : page === 'park'
          ? '<div class="roadTop">' +
            ico('exit', 'X', 'Otele dön') +
            '<div class="roadCash">' +
            I('Wallet', 16) +
            cash(s.cash) +
            '</div>' +
            ico('light', ['Sun', 'Sunset', 'Moon'][mode], 'Işığı değiştir') +
            '</div>'
          : ''
    if (page === 'road') {
      panel.innerHTML = ''
      update()
      return
    }
    const [guest, dest, fee] = D.transfer(s)
    const job = D.town(s).ride !== s.day
    let html = ''
    if (page === 'park') {
      const plot = D.town(s).plots[spot - 5]
      const hotel = plot?.plan && plot.open <= s.day
      const location = hotel ? D.projects[plot.plan - 1].name : plot?.plan ? 'Şantiye' : R.places[spot][1]
      html =
        (message ? '<div class="roadNotice">' + message + '</div>' : '') +
        title((s.personal?.car?'MERCAN GT S':'MAREA GT')+' · 3.0 β7 &nbsp; / &nbsp; ' + location.toLocaleUpperCase('tr'), place(spot))
      if (spot === 0)
        html +=
          (job
            ? p(
                guest +
                  ' · ' +
                  place(dest) +
                  ' · ' +
                  cash(fee) +
                  '<br>Düz kavşakta 60, virajda 40 km/sa altında kal, 7.500 ₺ prim al.',
              ) + btn('vip', I('Users', 17) + ' VIP transferine başla', 'primary')
            : p('Bugünün transferi tamam. Ücretsiz gezmeye devam edebilirsin.')) +
          btn('map', I('Map', 17) + ' Şehir haritası', job ? 'secondary' : 'primary')
      else
        html +=
          (hotel?btn('enterCity','Lobiye gir','primary'):'')+
          btn('venue', hotel ? 'Oteli yönet' : plot?.plan ? 'İnşaatı incele' : actions[spot], 'primary') +
          group(btn('map', I('Map', 16) + ' Harita') + btn('go:0', 'Otele sür'))
      if (spot === 8 && opts.dest === 8) html += btn('exit', 'Davete dön', 'secondary')
      html += btn('roam', I('CarFront', 17) + ' Serbest sürüş', 'roadPlain rideFree')
    } else if (page === 'pause')
      html =
        title('SÜRÜŞ DURAKLATILDI', place(r.to)) +
        p(
          'Otomobil rotayı izler. Serbest sürüşte sıradaki konuma girmek için “Durakta in” düğmesine dokun. Soldan bir yön seçerek sıradaki kavşakta farklı bir yola sapabilirsin. Düz yol varsa aynı oka tekrar basarak dönüşü iptal edebilirsin. Sağdaki oklarla gaz ve freni kontrol et. Hız sabitlemeyi kapatırsan gazı basılı tutman gerekir.',
        ) +
        p('Durunca D ve R arasında geçiş yap. Geri viteste gazı basılı tutarak son yol kesiminde geri gel. Klavye ile yön tuşları veya WASD, kamera için C, duraklatmak için Esc.') +
        btn('resume', 'Devam et', 'primary') +
        btn('cancel', 'Son durağa dön') +
        btn('exit', opts.dest === 8 ? 'Davete dön' : 'Otelde bitir')
    else if (page === 'map') html = overview(s, spot)
    else if (page === 'venue')
      html =
        row('Grup kasası', cash(s.cash)) +
        (message ? '<div class="roadNotice">' + message + '</div>' : '') +
        venue(s, spot)
    else if (page === 'confirm') html = confirm
    const back = page === 'confirm' ? 'venue' : page === 'pause' ? 'resume' : 'park'
    panel.innerHTML =
      '<article>' +
      (page === 'park' ? '' : ico(back, 'X', 'Geri', 'roadBack')) +
      html +
      (page === 'venue' || page === 'map' ? btn('park', 'Araca dön', 'roadPlain') : '') +
      '</article>'
  }
  function update() {
    if (r.roam) {
      $('streetTarget').textContent = place(r.to)
      $('pullOver').textContent = r.park ? 'Durak seçildi ✓' : 'Durakta in'
      $('pullOver').classList.toggle('pullActive', r.park)
    }
    const turn = R.junction(r),
      distance = Math.ceil(r.path.len - r.d)
    const guide = turn
      ? Math.ceil(turn.at - r.d) +
        ' m · ' +
        (turn.sign === 0 ? 'Düz devam' : turn.sign < 0 ? 'Sola dön' : 'Sağa dön')
      : distance + ' m · ' + (r.roam && !r.park ? 'Geçiş' : 'Varış')
    if (lastInfo !== guide) {
      $('guide').textContent = guide
      lastInfo = guide
    }
    $('kph').textContent = Math.round(Math.abs(r.speed) * 3.6) + ' km/sa'
    $('comfort').textContent = r.vip ? (r.rough ? 'VIP · Standart' : 'VIP · Konforlu') : distance + ' m'
    $('comfort').classList.toggle('bad', !!(r.vip && r.rough))
    const gear=hud.querySelector('[data-road=gear]')
    gear.textContent=r.reverse?'R':'D'
    gear.classList.toggle('indicate',!!r.reverse)
    gear.disabled=Math.abs(r.speed)>.35
    $('cruise').disabled=!!r.reverse
    $('cruise').textContent = r.reverse?'Geri vites':r.cruise ? 'Hız sabit' : 'Manuel gaz'
    $('carDot').setAttribute(
      'transform',
      'translate(' + state.x + ' ' + state.z + ') rotate(' + (state.yaw * 180) / Math.PI + ')',
    )
    const turns = R.turns(r)
    for (const [action, sign] of [
      ['left', -1],
      ['right', 1],
    ]) {
      const b = hud.querySelector('[data-road=' + action + ']')
      b.disabled = !turns.some((v) => v.sign === sign)
      b.classList.toggle('indicate', turn?.sign === sign)
    }
  }
  function command(cmd) {
    if (closed) return
    const [a, b, k, h] = cmd.split(':'),
      n = Number(k)
    if (a === 'exit' || a === 'sea') return close(a === 'sea' ? 'marina' : '')
    if (a === 'roam') return depart(spot === 0 ? 1 : 0, 'roam')
    if (a === 'stop' && r?.roam) {
      r.park = !r.park
      return
    }
    if (a === 'vip' && spot === 0 && D.town(s).ride !== s.day) return depart(D.transfer(s)[1], true)
    if (a === 'go') return depart(Number(b))
    if (a === 'light') {
      mode = (mode + 1) % 3
      load()
      draw('park')
      return
    }
    if (a === 'cancel') {
      r = null
      message = ''
      view = 0
      state = R.sample(R.pathFor(R.shortest(spot, spot ? 0 : 1)), 0)
      draw('park')
      return
    }
    if(a==='enterCity'&&spot>=5&&spot<=7&&D.lotQuote(s,spot-5,E.market(s)).rooms)return close('cityWalk:'+(spot-5)+':park')
    if (a === 'venue' && spot === 0) return close()
    if (a === 'ask') {
      const cost =
        b === 'bid'
          ? D.auction(s, +h, E).bids[n]
          : b === 'yacht'
            ? D.fleet[n].price
            : b === 'build'
              ? D.projects[n].cost
              : b === 'source'
                ? 18000
                : n
                  ? 28000
                  : 12000
      const name =
        b === 'bid'
          ? D.parcels[+h].name
          : b === 'build'
            ? D.projects[n].name
            : b === 'yacht'
              ? D.fleet[n].name
              : b === 'source'
                ? 'Yerel tedarik'
                : place(spot)
      confirm =
        title('ONAY  /  OYUN PARASI', name) +
        row('İşlem bedeli', cash(cost)) +
        row('Ödeme sonrası', cash(s.cash - cost)) +
        p(
          b === 'bid'
            ? 'Bu tur için tek teklifin. Yalnızca kazanırsan ödeme alınır.'
            : b === 'partner'
              ? 'Ödeme yalnızca teklif kabul edilirse yapılır.'
              : 'İşlem hemen kaydedilir.',
        ) +
        btn(cmd.replace('ask:', 'pay:'), 'Onayla', 'primary') +
        btn('venue', 'Vazgeç')
      return draw('confirm')
    }
    if (a === 'pay') {
      const id = b === 'bid' && spot === 4 ? 5 + Number(h) : spot
      message = D.transact(s, id, b, n, E) || 'İşlem yapılamadı.'
      opts.save()
      opts.chime(true)
      if (['build', 'yacht', 'bid'].includes(b)) load()
      return draw('venue')
    }
    if (a === 'resume' && r) return draw('road')
    if (['map', 'park', 'venue'].includes(a)) {
      message = ''
      return draw(a)
    }
    if (page !== 'road') return
    if (a === 'pause') return draw('pause')
    if (a === 'cam') view = (view + 1) % 3
    if (a === 'gear') R.gear(r)
    if (a === 'cruise' && !r.reverse) r.cruise = !r.cruise
    if (a === 'left' || a === 'right') {
      const sign = a === 'left' ? -1 : 1
      const straight = R.turns(r).some((v) => v.sign === 0)
      if (R.chooseTurn(r, R.junction(r)?.sign === sign && straight ? 0 : sign)) {
        hud.querySelector('.mini').outerHTML = map(spot, r)
        update()
        opts.chime()
      }
    }
  }
  listen(root, 'click', (e) => {
    e.stopPropagation()
    const b = e.target.closest('button[data-road]')
    if (b && !b.disabled) command(b.dataset.road)
  })
  listen(root, 'pointerdown', (e) => {
    const b = e.target.closest('button')
    if (!b || !['gas', 'brake'].includes(b.dataset.road)) return
    e.preventDefault()
    b.setPointerCapture(e.pointerId)
    held.set(e.pointerId, b.dataset.road)
  })
  for (const name of ['pointercancel', 'pointerup', 'lostpointercapture'])
    listen(root, name, (e) => held.delete(e.pointerId))
  const keys = {
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    ArrowUp: 'gas',
    KeyW: 'gas',
    ArrowDown: 'brake',
    KeyS: 'brake',
    KeyC: 'cam',
    Space: 'cruise',
  }
  listen(document, 'keydown', (e) => {
    if (e.code === 'Escape' && !e.repeat) {
      command(
        page === 'pause'
          ? 'resume'
          : page === 'road'
            ? 'pause'
            : page === 'park'
              ? 'exit'
              : page === 'confirm'
                ? 'venue'
                : 'park',
      )
      return
    }
    if (page !== 'road' || !keys[e.code]) return
    e.preventDefault()
    const a = keys[e.code]
    if (a === 'gas' || a === 'brake') held.set(e.code, a)
    else if (!e.repeat) command(a)
  })
  listen(document, 'keyup', (e) => held.delete(e.code))
  listen(window, 'blur', () => {
    if (page === 'road') draw('pause')
  })
  listen(document, 'visibilitychange', () => {
    if (document.hidden && page === 'road') draw('pause')
  })
  load()
  if(!spot)D.arrive(s, 0, E)
  opts.save()
  if (opts.dest) depart(opts.dest)
  else draw('park')
  let frame = -1,
    lastSize = ''
  return (dt) => {
    if (closed) return
    if (page === 'road') {
      const pedals = [...held.values()]
      const before = r.rough,
        origin = r.from
      R.tickDrive(r, pedals.includes('gas'), pedals.includes('brake'), dt, !!s.personal?.car)
      if (origin !== r.from && r.roam) hud.querySelector('.mini').outerHTML = map(spot, r)
      state = R.chassis(r)
      sound(Math.abs(r.speed))
      if (before !== r.rough) opts.chime()
      if (r.done) {
        spot = r.to
        message = D.arrive(s, spot, E, r.vip ? r : null)
        opts.save()
        opts.chime(true)
        view = 0
        r = null
        draw('park')
      } else update()
    }
    if (page !== 'pause') t += dt
    const size = innerWidth + 'x' + innerHeight
    if (page === 'road' || t - frame > 0.08 || size !== lastSize || frame < 0) {
      world.paint(t, state, view, page !== 'road' && page !== 'pause', r?.to ?? spot)
      frame = t
      lastSize = size
    }
  }
}
