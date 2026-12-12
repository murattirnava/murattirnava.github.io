import * as E from './engine.js'
import { money as tl, pct, number as num, calendar, clamp, sum } from './engine.js'
import { icon as I } from './icons.js'
import { setupMap } from './map.js'
import { createWorld } from './world.js'
const $ = (id) => document.getElementById(id),
  map = setupMap(),
  key = 'marea.hotel.v1'
let gmMode = 0,
  gmReport,
  imported,
  broken = false
function read() {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return E.fresh()
    const data = JSON.parse(raw)
    if (E.validSave(data)) return data
    broken = true
  } catch {
    broken = true
  }
  return E.fresh()
}
let s = read(),
  speed = 0,
  panel = '',
  report = null,
  walk = false,
  world,
  clean = false,
  muted = true,
  reduce = matchMedia('(prefers-reduced-motion: reduce)').matches,
  quality = innerWidth > 800 ? 1 : 0,
  tab = 0
let timeout,
  ac,
  ambient,
  fx,
  rainToday = false
function save() {
  try {
    if (broken) return
    localStorage.setItem(key, JSON.stringify(s))
  } catch {
    broken = true
    toast('Bu tarayıcıda kayıt yapılamadı.')
  }
}
function toast(msg) {
  $('toast').textContent = msg
  $('toast').classList.add('up')
  clearTimeout(timeout)
  timeout = setTimeout(() => $('toast').classList.remove('up'), 3400)
}
function audio() {
  if (muted) return
  try {
    if (!ac) {
      ac = new AudioContext()
      const buffer = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      const noise = ac.createBufferSource(),
        filter = ac.createBiquadFilter(),
        lfo = ac.createOscillator(),
        depth = ac.createGain()
      ambient = ac.createGain()
      fx = ac.createGain()
      fx.gain.value = 0.14
      noise.loop = true
      noise.buffer = buffer
      filter.type = 'lowpass'
      filter.frequency.value = 550
      depth.gain.value = 230
      lfo.frequency.value = 0.128
      lfo.connect(depth).connect(filter.frequency)
      noise.connect(filter).connect(ambient).connect(ac.destination)
      fx.connect(ac.destination)
      lfo.start()
      noise.start()
    }
    ac.resume()
    ambient.gain.value = 0.105
    chime()
  } catch {
    muted = true
    toast('Bu tarayıcıda ses açılamıyor.')
  }
}
function chime(full = false) {
  if (muted || !ac) return
  ;(full ? [392, 493.88, 587.33, 783.99] : [523.25, 659.26]).forEach((n, i) => {
    const t = ac.currentTime + i * 0.108,
      o = ac.createOscillator(),
      g = ac.createGain()
    o.type = 'sine'
    o.frequency.value = n
    g.gain.setValueAtTime(0.001, t)
    g.gain.exponentialRampToValueAtTime(0.24, t + 0.018)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.46)
    o.connect(g).connect(fx)
    o.start(t)
    o.stop(t + 1.5)
  })
}
const btn = (act, txt, cls = '', extra = '') =>
  `<button type="button" data-act="${act}" class="${cls}" ${extra}>${txt}</button>`
const iconBtn = (act, name, title, cls = '', sz = 20) =>
  btn(act, I(name, sz), 'icon ' + cls, `title="${title}" aria-label="${title}"`)
const action = (act, txt, icon = '', cls = 'primary', disabled = false) =>
  btn(act, (icon ? I(icon, 17) : '') + txt, 'action ' + cls, disabled ? 'disabled' : '')
const views = [
  ['home', 'LayoutGrid', 'Genel'],
  ['rates', 'TrendingUp', 'Fiyatlar'],
  ['deal', 'Handshake', 'Kontrat'],
  ['team', 'Users', 'Personel'],
  ['invest', 'Building2', 'Yatırım'],
  ['finance', 'ChartColumn', 'Finans'],
  ['chain', 'Globe', 'Zincir'],
]
const areas = [
  ['lobby', 'ConciergeBell', 'Lobi', 0.337, 0.455],
  ['rates', 'BedDouble', 'Odalar', 0.582, 0.354],
  ['food', 'Utensils', 'Restoran', 0.826, 0.511],
  ['pool', 'Waves', 'Havuz', 0.484, 0.651],
]
const dot = '<span class="dot"></span>'
const positive = (v) => (v >= 0 ? 'green' : 'bad')
const signed = (v) => (v > 0 ? '+' : '') + tl(v)
const cash = (n) => (Math.abs(n) < 1e7 ? tl(n) : num(n / 1e6, 2) + ' Mn ₺')
const metric = (act, icon, label, v, color = '') =>
  btn(act, `${I(icon, 23)}<span><small>${label}</small><b class="${color}">${v}</b></span>`, 'metric')
const timeStr = (n) => [Math.floor(n / 60), Math.floor(n % 60)].map((v) => String(v).padStart(2, '0')).join(':')
function draw() {
  const q = E.quote(s),
    unread = !s.decision || s.seen !== s.day
  rainToday = q.m.rain
  $('app').className = (walk ? 'walk ' : '') + (clean ? 'clean ' : '') + (panel ? 'open ' : '')
  $('head').innerHTML =
    btn('open:home', `<span class="emblem"></span><span>MAREA<small>HOTEL EMPIRE</small></span>`, 'brand') +
    `<div class="stats glass">${metric('open:finance', 'Wallet', 'Kasa', cash(s.cash), s.cash < 0 ? 'bad' : '')}${metric('open:rates', 'BedDouble', 'Doluluk', pct(q.occ) + '<em>' + q.count + '/' + q.rooms + '</em>')}${metric('open:team', 'Star', 'Puan', num(s.rating) + '<em>/ 10</em>')}</div>
 <div class="tools">${iconBtn('sound', muted ? 'VolumeX' : 'Volume2', muted ? 'Sesi aç' : 'Sesi kapat', 'glass sound')}${btn('open:news', I('Bell') + (unread ? dot : ''), 'glass icon', 'aria-label="Bildirimler" title="Bildirimler"')}${iconBtn('open:settings', 'Settings', 'Ayarlar', 'glass')}</div>`
  const goal = E.mission(s)
  $('mission').innerHTML = btn(
    'open:tasks',
    `<span class="medal">${I('Flag', 19)}</span><span><small>HEDEF ${String(s.goal + 1).padStart(2, '0')}</small><b>${goal[0]}</b></span>${I('ChevronRight', 16)}`,
    'goal glass',
  )
  $('pins').innerHTML = walk
    ? ''
    : areas
        .map(([act, ic, label, x, y], i) =>
          btn(
            'open:' + act,
            `${I(ic, 18)}<b>${label}</b>${i === 0 && !s.decision ? dot : ''}<i></i>`,
            'pin',
            `data-x="${x}" data-y="${y}" data-i="${i}" aria-label="${label}"`,
          ),
        )
        .join('')
  map.position()
  $('camera').innerHTML = clean
    ? iconBtn('clean', 'Eye', 'Kontrolleri göster', 'glass')
    : `<div class="glass camgroup">${walk ? iconBtn('open:spots', 'MapPin', 'Hızlı geçiş') : iconBtn('zoom:1', 'Plus', 'Yakınlaş') + iconBtn('zoom:0', 'Minus', 'Uzaklaş')}${iconBtn('center', 'Focus', 'Kamerayı ortala')}${iconBtn('clean', 'EyeOff', 'Kontrolleri gizle')}</div>`
  $('clock').innerHTML =
    `<div class="clockcard glass">${btn('open:forecast', `<span class="weather">${I(q.m.rain ? 'CloudRain' : s.minute >= 1140 ? 'Moon' : 'Sun', 22)}<span>${q.m.temperature}°</span></span><span class="when"><b id="date">${calendar(s.day, { day: 'numeric', month: 'short' })} · ${calendar(s.day, { weekday: 'short' })}</b><span id="hour">${timeStr(s.minute)}</span></span>`, 'time')}<div class="time-tools">${[0, 1, 3, 8].map((v, i) => btn('speed:' + v, i > 1 ? v + '×' : I(i ? 'Play' : 'Pause', 15), speed === v ? 'selected' : '', `aria-label="${['Duraklat', 'Oynat', '3 kat hız', '8 kat hız'][i]}"`)).join('')}</div></div>`
  $('end').innerHTML =
    btn(
      walk ? 'leave' : 'walk',
      I(walk ? 'Map' : 'Footprints', 18) + (walk ? 'Otele dön' : '3B Gezinti'),
      'tour glass',
    ) + btn('open:close', 'Günü bitir' + I('ChevronsRight', 21), 'finish')
  document.querySelector('nav').innerHTML = views
    .map(([id, ic, name]) =>
      btn('open:' + id, I(ic, 22) + '<span>' + name + '</span>', panel === id ? 'current' : ''),
    )
    .join('')
  if (walk && world) {
    world.joy(0, 0)
    world.update(s, q)
    tourInfo(world.nearest())
  }
}
function tourInfo(location) {
  if (!walk) return
  const [thing, from, to] = world.order(),
    done = s.served === s.day,
    found = s.found === s.day
  const prompt = done
    ? 'Günün görevleri tamam'
    : found
      ? thing + ' · ' + (s.picked === s.day ? to : from)
      : `Kayıp anahtar · ${world.clue()}`
  $('tourHud').innerHTML =
    `<div id="walktip" class="glass">${I(done ? 'Check' : found ? 'ConciergeBell' : 'KeyRound', 16)} ${prompt}${done ? '' : '<span id="guideArrow">' + I('Navigation', 15) + '</span><span id="distance"></span>'}</div><div id="stick"><span></span></div><div id="walkhelp">W A S D &nbsp; · &nbsp; Sürükle ve etrafa bak</div>` +
    btn('interact', I(location.icon, 19) + location.title + '<kbd>E</kbd>', 'interact glass')
  const stick = $('stick')
  function move(e) {
    const box = stick.getBoundingClientRect(),
      x = e.clientX - box.left - box.width / 2,
      y = e.clientY - box.top - box.height / 2,
      n = Math.max(30, Math.hypot(x, y))
    stick.firstElementChild.style.transform = `translate(${(x / n) * 29}px,${(y / n) * 29}px)`
    world.joy(x / n, y / n)
  }
  stick.onpointerdown = (e) => {
    stick.setPointerCapture(e.pointerId)
    move(e)
  }
  stick.onpointermove = (e) => {
    if (stick.hasPointerCapture(e.pointerId)) move(e)
  }
  stick.onlostpointercapture = () => {
    stick.firstElementChild.style.transform = ''
    world.joy(0, 0)
  }
}
function moveButton(location) {
  const el = $('tourHud').querySelector('.interact')
  if (el) el.innerHTML = I(location.icon, 19) + location.title + '<kbd>E</kbd>'
}
const section = (title, aside = '') => `<div class="section"><h3>${title}</h3><span>${aside}</span></div>`
const p = (txt) => '<p>' + txt + '</p>'
const line = (label, value, cls = '') =>
  `<div class="line"><span>${label}</span><b class="${cls}">${value}</b></div>`
const tile = (label, value, cls = '') =>
  `<div><small>${label}</small><strong class="${cls}">${value}</strong></div>`
const tiles = (...a) => '<div class="tiles">' + a.join('') + '</div>'
const box = (content, cls = '') => `<article class="${cls}">${content}</article>`
const pic = (id, title, sub) => `<div class="pic pic${id}"><small>${sub}</small><h2>${title}</h2></div>`
const row = (title, sub, inner) => `<div class="row"><div><b>${title}</b><p>${sub}</p></div>${inner}</div>`
const step = (act, value, down = false, up = false) =>
  `<div class="step">${btn(act + ':-1', I('Minus', 16), 'icon', 'aria-label="Azalt" ' + (down ? 'disabled' : ''))}<b>${value}</b>${btn(act + ':1', I('Plus', 16), 'icon', 'aria-label="Artır" ' + (up ? 'disabled' : ''))}</div>`
const bar = (amount) => `<div class="bar"><span style="width:${clamp(amount, 0, 100)}%"></span></div>`
const options = (field, arr) =>
  '<div class="options">' +
  arr.map((n, i) => btn('set:' + field + ':' + i, n, s[field] === i ? 'on' : '')).join('') +
  '</div>'
const run = (name, txt, price, disabled = false) =>
  action('buy:' + name, txt + ' · ' + tl(price), '', 'secondary', disabled)
const taskActs = [
  'lobby',
  'deal',
  'close',
  'invest',
  'rates',
  'close',
  'team',
  'invest',
  'chain',
  'close',
  'chain',
  'chain',
  'chain',
  'chain',
]
function task() {
  const [name, desc, get, target, prize] = E.mission(s)
  const prog = clamp(get(s), 0, target)
  return box(
    `<small class="gold">${I('Flag', 15)} HEDEF ${s.goal + 1}</small><h2>${name}</h2>${p(desc)}${bar((100 * prog) / target)}${line('Ödül', '+' + tl(prize), 'green')}${action('open:' + (taskActs[s.goal] || 'close'), 'Hedefe git', 'ArrowRight')}`,
    'quest',
  )
}
function decision() {
  if (s.decision)
    return box(
      I('Check', 17) +
        ' Bugünün kararı verildi.' +
        p(E.eventFor(s.day)[s.decision === 1 ? 2 : 6]) +
        action('open:deal', 'Kontrat masasına geç', 'Handshake', 'secondary'),
    )
  const e = E.eventFor(s.day)
  return box(
    `<small class="gold">${I(e[10], 16)} GÜNÜN KARARI</small><h2>${e[0]}</h2>${p(e[1])}` +
      [2, 6]
        .map((j, i) =>
          btn(
            'choose:' + (i + 1),
            `<b>${e[j]} ${I('ChevronRight', 16)}</b><span>${signed(e[j + 1])} &nbsp; · &nbsp; ${e[j + 2] >= 0 ? '+' : ''}${num(e[j + 2], 3).replace(/0$/, '')} puan${e[j + 3] ? ' · ' + (e[j + 3] > 0 ? '+' : '') + e[j + 3] + ' moral' : ''}</span>`,
            'choice',
          ),
        )
        .join(''),
    'quest',
  )
}
function breakdown(q) {
  return box(
    line('Bireysel satış', tl(q.individual)) +
      line('Garantili oda geliri', tl(q.deal)) +
      line('Ek hizmetler', tl(q.extra)) +
      line('Kanal komisyonu', tl(-q.fee)) +
      line('Oda ve servis giderleri', tl(-q.serviceCost)) +
      line('Maaşlar', tl(-q.payroll)) +
      line('Sabit giderler', tl(-q.fixed)) +
      (q.branch ? line('Diğer oteller · net', tl(q.branch)) : '') +
      (q.installment ? line('Kredi faizi', tl(-3000)) : '') +
      '<hr>' +
      line('Faaliyet sonucu', signed(q.profit), positive(q.profit)) +
      (q.offset ? line('Avans mahsubu', tl(-q.offset)) : '') +
      (q.installment ? line('Anapara ödemesi', tl(-25000)) : '') +
      line('Kapanışta kasaya yansıyacak', signed(q.flow), positive(q.flow)),
  )
}
function summary(q) {
  return tiles(
    tile('Doluluk', pct(q.occ)),
    tile('Ort. fiyat', tl(q.adr)),
    tile('Kâr', signed(q.profit), positive(q.profit)),
  )
}
function trend() {
  const a = s.history.slice(-30)
  if (!a.length) return p('İlk kapanıştan sonra son 30 günün kâr grafiği burada görünür.')
  const hi = Math.max(...a.map((x) => Math.abs(x.profit)), 1)
  return box(
    `<div class="graph">${a.map((d) => `<i class="${d.profit < 0 ? 'loss' : ''}" title="${calendar(d.day)} · ${tl(d.profit)}" style="height:${Math.max(2, (Math.abs(d.profit) * 50) / hi)}%"></i>`).join('')}</div>` +
      line(calendar(a[0].day) + ' – ' + calendar(a.at(-1).day), signed(sum(a.map((x) => x.profit)))) +
      line('Ortalama doluluk', pct(sum(a.map((x) => x.occ)) / a.length)),
  )
}
function content(id) {
  const q = E.quote(s),
    m = q.m
  const actions = (items) => '<div class="buttons">' + items.join('') + '</div>'
  switch (id) {
    case 'home':
      return (
        pic(4, 'Marea Bodrum', 'YALIKAVAK  /  ' + q.rooms + ' ODA') +
        section('Bugünün tahmini', calendar(s.day, { day: 'numeric', month: 'long', year: 'numeric' })) +
        summary(q) +
        (m.fest ? box(m.fest + p('Bölgede talep yükseliyor. Fiyatları gözden geçir.')) : '') +
        task() +
        section('Tesis durumu') +
        box(
          line('Bakım', pct(s.condition / 100)) +
            bar(s.condition) +
            line('Ekip morali', pct(s.morale / 100)) +
            bar(s.morale) +
            line('Hizmet beklentisi', num(q.satisfaction) + ' / 10'),
        ) +
        action('open:gm', 'Genel müdür · Yetki devri', 'BriefcaseBusiness', 'secondary') +
        actions([
          action('open:forecast', '7 günlük tahmin', 'CalendarDays', 'secondary'),
          action('open:guide', 'Nasıl oynanır?', 'BookOpen', 'secondary'),
        ])
      )
    case 'lobby':
      return (
        pic(3, 'Lobi', 'MİSAFİR İLİŞKİLERİ') +
        decision() +
        section('Bugünkü konaklama') +
        box(
          line('Dolu oda', q.count + ' / ' + q.rooms) +
            line('Garantili satış', q.guaranteed + ' oda') +
            line('Tahmini misafir', Math.round(q.count * 1.84) + ' kişi'),
        ) +
        action('open:team', 'Ön büroyu yönet', 'Users', 'secondary')
      )
    case 'tasks':
      return (
        task() +
        section('Sıradaki hedefler') +
        E.goals
          .slice(s.goal + 1, s.goal + 5)
          .map(([n, t, , , r]) => row(n, t, '<b class="gold">+' + tl(r) + '</b>'))
          .join('') +
        section('Kariyer') +
        line('Tamamlanan hedefler', s.goal) +
        line('Kârlı günler', s.green) +
        line('İmzalanan sözleşmeler', s.signed) +
        line('En yüksek puan', num(s.best))
      )
    case 'rates':
      return (
        pic(0, 'Oda fiyatları', 'GELİR YÖNETİMİ') +
        summary(q) +
        section('Gecelik fiyatlar', q.count + ' / ' + q.rooms + ' oda') +
        E.categories
          .map((label, i) =>
            row(
              label,
              q.sold[i] + (i ? 0 : q.guaranteed) + '/' + q.inv[i] + ' dolu · Öneri ' + tl(E.recommended(s)[i]),
              step(
                'rate:' + i,
                s.rates[i].toLocaleString('tr-TR') + ' ₺',
                s.rates[i] <= E.base[i] * 0.4,
                s.rates[i] >= E.base[i] * 2.2,
              ),
            ),
          )
          .join('') +
        box(
          line('Oda başı gelir (RevPAR)', tl(q.revpar)) +
            line('Doğrudan satış', pct(q.direct)) +
            line('Çevrimiçi acente komisyonu', tl(q.fee)),
        ) +
        actions([
          action('recommend', 'Öneriyi uygula', 'TrendingUp', 'secondary'),
          action(
            'auto',
            'Otomatik ' + (s.auto ? 'açık' : 'kapalı'),
            s.auto ? 'Check' : 'SlidersHorizontal',
            s.auto ? 'primary' : 'secondary',
          ),
        ]) +
        p('Fiyatlar anında uygulanır. Otomatik yönetim her sabah piyasa ve puanına göre fiyat belirler.') +
        section('Rakip fiyatları', 'Bahçe Deluxe') +
        E.rivals.map((v, i) => line(v, tl(m.competitors[i]))).join('') +
        action('open:forecast', 'Talep takvimi', 'CalendarDays', 'secondary') +
        section('Pazarlama') +
        p('4 günlük kampanya bireysel talebi ve komisyonsuz satış payını artırır.') +
        run('boost', s.boost ? s.boost + ' gün kaldı' : 'Kampanyaya başla', 24000, !!s.boost)
      )
    case 'deal':
      return (
        section('Kontrat masası', E.free(s) + ' oda serbest') +
        p(
          'Bahçe Deluxe için her gece garantili satış. İmza anında avansı alırsın. Tutar her gece eşit mahsup edilir. Karşı teklifte net fiyat %5 artar, acente masadan kalkabilir.',
        ) +
        (s.contracts.length
          ? box(
              '<b>Yürürlükteki kontratlar</b>' +
                s.contracts
                  .map((c) => line(c.agent + ' · ' + c.q + ' oda', c.left + ' gece × ' + tl(c.net * c.q)))
                  .join(''),
            )
          : '') +
        E.offers(s)
          .filter((c) => !s.closed.includes(c.i))
          .map((c) =>
            box(
              `<small class="gold">${c.i === 2 ? 'GRUP' : 'ACENTE'} · ${c.q} ODA × ${c.n} GECE</small><h2>${c.agent}</h2>` +
                line('Liste / EB / Komisyon', tl(c.rack) + ' / ' + pct(c.eb) + ' / ' + pct(c.commission)) +
                line('Net oda' + (c.counter ? ' (+' + c.counter * 5 + '%)' : ''), tl(c.net)) +
                line('Toplam garanti', tl(c.amount)) +
                line('Peşin avans · ' + pct(c.av), tl(c.advance), 'green') +
                actions([
                  action('counter:' + c.i, 'Karşı teklif', '', 'secondary', c.q > E.free(s)),
                  action(
                    'sign:' + c.i,
                    c.q > E.free(s) ? 'Yer yok' : 'İmzala',
                    'FileSignature',
                    'primary',
                    c.q > E.free(s),
                  ),
                ]),
            ),
          )
          .join('') +
        (s.closed.length === 3 ? p('Bugünkü görüşmeler bitti. Yarın yeni teklifler gelecek.') : '')
      )
    case 'team':
      return (
        action('open:gm', 'Genel müdür · Yetki devri', 'BriefcaseBusiness', 'secondary') +
        tiles(
          tile('Personel', sum(s.staff)),
          tile('Moral', pct(s.morale / 100)),
          tile('Günlük ücret', tl(q.payroll)),
        ) +
        section('Vardiya planı', 'Mevcut / İhtiyaç') +
        E.departments
          .map((v, i) =>
            row(
              v,
              tl(E.wages[i]) + ' / kişi · ' + (s.staff[i] < q.crew.need[i] ? 'Eksik ekip' : 'Yeterli'),
              step('staff:' + i, s.staff[i] + ' / ' + q.crew.need[i], s.staff[i] === 1, s.staff[i] === 25),
            ),
          )
          .join('') +
        p('İşe alım ve ayrılış kişi başı 4.000 ₺. Eksik ekip, moral ve misafir puanını etkiler.') +
        section('Hizmet standardı', num(q.satisfaction) + ' / 10 beklenti') +
        options('service', ['Ekonomik', 'Klasik', 'İmza']) +
        section('Ekip gelişimi', 'Eğitim ' + s.training + ' / 5') +
        run('teach', 'Eğitim ver', 60000, s.training >= 5) +
        run('rest', 'Ekip primi ver', 18000, s.morale === 100) +
        section('Teknik servis', pct(s.condition / 100)) +
        bar(s.condition) +
        run('care', 'Genel bakım +28', 34000, s.maintenance || s.condition === 100) +
        section('Son yorumlar') +
        (s.history
          .slice(-4)
          .reverse()
          .map((h) => box(line(calendar(h.day), num(h.rating) + ' / 10') + p('“' + h.review + '”')))
          .join('') || p('Misafirler ilk gece sonunda yorum bırakacak.'))
      )
    case 'invest':
      return (
        section('Tesis gelişimi', cash(s.cash)) +
        p('Her geliştirme kalıcıdır. Yeni oda açtığında personel ihtiyacını kontrol et.') +
        E.amenities
          .map(([name, icon, , desc, max], i) =>
            box(
              `<div class="line"><b>${I(icon, 19)} ${name}</b><small>${s.level[i]} / ${max}</small></div>` +
                p(desc) +
                bar((100 * s.level[i]) / max) +
                (s.level[i] < max ? run('build:' + i, 'Geliştir', E.cost(s, i)) : p('Tamamlandı')),
            ),
          )
          .join('')
      )
    case 'food':
      return (
        pic(1, 'Teras restoran', 'YİYECEK & İÇECEK') +
        summary(q) +
        section('Menü') +
        options('menu', ['Kahvaltı', 'Yarım pansiyon', 'Şef menüsü']) +
        p(
          'Daha zengin menü ek gelir ve memnuniyeti artırır. Şef menüsü için daha fazla servis personeli gerekir.',
        ) +
        box(
          line('Mutfak & servis', s.staff[2] + ' / ' + q.crew.need[2]) +
            line('Günlük menü geliri', tl(q.count * ([400, 820, 1420][s.menu] + 320 * s.level[1]))) +
            line('Mutfak seviyesi', s.level[1] + ' / 3'),
        ) +
        action('open:invest', 'Mutfağı geliştir', 'Utensils', 'secondary') +
        action('open:team', 'Vardiya planı', 'Users', 'secondary')
      )
    case 'pool':
      return (
        pic(2, 'Sonsuzluk havuzu', 'SAHİL KULÜBÜ') +
        summary(q) +
        section('Havuz operasyonu', m.temperature + '°C') +
        options('pool', ['Kapalı', 'Açık']) +
        p(
          'Havuzu açmak günlük 4.300 ₺ sabit gider ekler. Kapatırsan talep ve memnuniyet düşer. Yağmurda cabana satışları azalır.',
        ) +
        box(
          line('Günlük havuz geliri', tl(s.pool ? q.count * (175 + (m.rain ? 80 : 420) * s.level[2]) : 0)) +
            line('Cabana seviyesi', s.level[2] + ' / 3') +
            line('Spa seviyesi', s.level[3] + ' / 3'),
        ) +
        action('open:invest', 'Sahile yatırım yap', 'Waves', 'secondary') +
        action(walk ? 'spot:2' : 'walk:2', 'Havuz başına git', 'Footprints')
      )
    case 'finance':
      return (
        tiles(tile('Kasa', cash(s.cash)), tile('Yıllık sonuç', cash(s.yearProfit), positive(s.yearProfit))) +
        section('Gün sonu tahmini', calendar(s.day)) +
        breakdown(q) +
        (s.ledger.length
          ? section('Kasaya işlenenler') +
            box(s.ledger.map(([d, v]) => line(d, signed(v), positive(v))).join(''))
          : '') +
        section('Faaliyet kârı') +
        trend() +
        section('İşletme kredisi') +
        box(
          s.debt
            ? line('Kalan anapara', tl(s.debt)) +
                line('Kalan taksit', s.term + ' × ' + tl(E.instalment)) +
                action('repay', 'Borcu kapat', 'Wallet', 'secondary', s.cash < s.debt)
            : p(
                '1.500.000 ₺ kredi al. 60 gün boyunca günlük 28.000 ₺ öde. Toplam faiz 180.000 ₺. Erken kapatırsan sadece kalan anaparayı ödersin.',
              ) + action('open:loan', 'Krediyi incele', 'Landmark', 'secondary'),
        ) +
        p('Gün kapanışında kasa −500.000 ₺ altına düşerse kariyer sona erer.')
      )
    case 'loan':
      return box(
        line('Kasaya yatacak', tl(E.loan)) +
          line('Toplam geri ödeme', tl(E.instalment * 60)) +
          line('Vade', '60 gün') +
          action('borrow', 'Krediyi kullan', 'Landmark') +
          action('open:finance', 'Vazgeç', '', 'secondary'),
      )
    case 'forecast':
      return (
        section('7 günlük görünüm', calendar(s.day, { year: 'numeric' })) +
        p(
          'Mevcut fiyat, personel ve kontratlarınla tahmin. Otomatik fiyat açıksa her gün için önerilen tarife kullanılır.',
        ) +
        E.forecast(s)
          .map((f, i) =>
            box(
              line(
                I(f.m.rain ? 'CloudRain' : 'Sun', 16) +
                  ' ' +
                  calendar(s.day + i, { day: 'numeric', month: 'short', weekday: 'short' }) +
                  ' · ' +
                  f.m.temperature +
                  '°',
                pct(f.occ) + ' dolu',
              ) +
                bar(100 * f.occ) +
                line(
                  f.m.fest || (f.m.weekend ? 'Hafta sonu' : 'Faaliyet kârı'),
                  signed(f.profit),
                  positive(f.profit),
                ),
            ),
          )
          .join('') +
        action('open:rates', 'Fiyatları ayarla', 'TrendingUp')
      )
    case 'rank':
      return (
        section('Ege sıralaması', 'Toplam kapasite') +
        E.standings(s)
          .map((o, i) =>
            box(
              line(i + 1 + '. ' + o.name, o.rooms + ' oda', o.name === 'Marea' ? 'gold' : '') +
                bar((o.rooms / E.standings(s)[0].rooms) * 100) +
                p(o.count + ' otel'),
            ),
          )
          .join('') +
        action('open:chain', 'Yatırım pazarına dön', 'Globe', 'secondary')
      )
    case 'gm':
      return (
        pic(3, 'Genel müdür', 'OPERASYON DEVRİ') +
        p(
          'Müdür seçtiğin süre boyunca günleri kapatır, misafir isteklerine yanıt verir ve ihtiyaç halinde bakım ve prim öder. Kontrat imzalamaz, kredi kullanmaz ve kadroyu değiştirmez.',
        ) +
        section('Karar önceliği') +
        '<div class="options">' +
        ['Denge', 'Nakit', 'Memnuniyet'].map((v, i) => btn('mode:' + i, v, gmMode === i ? 'on' : '')).join('') +
        '</div>' +
        box(
          line('Günlük ücret', tl(E.gmFee)) +
            line('Oda fiyatı', s.auto ? 'Otomatik' : 'Sabit') +
            p('Kasa 100.000 ₺ altına düşerse müdür yeni gün başlatmaz. İlerleme hemen kaydedilir.') +
            action('auto', s.auto ? 'Sabit fiyata geç' : 'Otomatik fiyatı aç', 'TrendingUp', 'secondary'),
        ) +
        (s.day < 4
          ? p('Yetki devri 4. günde açılır.')
          : s.cash < 100000
            ? p('Kasa 100.000 ₺ altındayken yetki veremezsin.')
            : p('Süreyi seçtiğinde o günleri hemen oynarsın.')) +
        actions(
          [7, 30].map((i) =>
            action('delegate:' + i, i + ' gün ilerle', 'FastForward', 'primary', s.day < 4 || s.cash < 100000),
          ),
        )
      )
    case 'gmReport':
      return (
        pic(4, gmReport.count + ' günlük rapor', 'GENEL MÜDÜR') +
        section(calendar(gmReport.first) + ' – ' + calendar(gmReport.last)) +
        box(
          line('Faaliyet sonucu', signed(gmReport.profit)) +
            line('Müdür ücreti', tl(-gmReport.count * E.gmFee)) +
            line('Bakım / Prim', gmReport.maintenance + ' / ' + gmReport.bonus) +
            line('Net nakit hareketi', signed(gmReport.net), positive(gmReport.net)) +
            line('Kasa', cash(s.cash)) +
            line('Ortalama doluluk', pct(gmReport.occ)) +
            line('Puan', num(gmReport.rating, 2) + ' → ' + num(s.rating, 2)),
        ) +
        trend() +
        action('dismiss', 'Otele dön', 'Hotel')
      )
    case 'chain': {
      const list = E.properties.filter((o) =>
        tab === 1
          ? s.owned.includes(o.id)
          : tab === 2
            ? s.owners[o.id] != null
            : !s.owned.includes(o.id) && s.owners[o.id] == null,
      )
      return (
        tiles(
          tile('Oteller', 1 + s.owned.length),
          tile('Şube kârı', cash(q.branch)),
          tile('Odalar', q.rooms + sum(s.owned.map((i) => E.properties[i].rooms))),
        ) +
        action('open:rank', 'Rakip zincirlerin sıralaması', 'Award', 'secondary') +
        section('Ege portföyü', '40 tesis') +
        p(
          'Şubelerini yerel müdürler yönetir. Gelirleri talebe ve ana otelin puanına bağlıdır. Rakiplerden alımda %35 devir payı ödersin.',
        ) +
        '<div class="options">' +
        ['Pazar', 'Bize ait', 'Rakipler'].map((t, i) => btn('tab:' + i, t, tab === i ? 'on' : '')).join('') +
        '</div>' +
        (tab === 1 ? row('Marea Bodrum', 'Ana tesis', q.rooms + ' oda') : '') +
        (list.length
          ? list
              .sort((a, b) => a.price - b.price)
              .map((o) =>
                row(
                  o.name,
                  o.rooms +
                    ' oda · ' +
                    (E.rivals[s.owners[o.id]] || 'Şube') +
                    '<br>Bugün ' +
                    signed(E.branchIncome({ owned: [o.id], rating: s.rating }, m)),
                  tab === 1
                    ? I('Check')
                    : action('property:' + o.id, cash(E.packagePrice(s, o.id)), '', 'secondary'),
                ),
              )
              .join('')
          : p('Bu grupta henüz başka tesis yok.'))
      )
    }
    case 'property': {
      const o = E.properties[propertyId],
        price = E.packagePrice(s, o.id)
      return (
        pic(4, o.name, 'TESİS DEVRİ') +
        box(
          line('Kapasite', o.rooms + ' oda') +
            line('Satın alma', tl(price)) +
            line('Kalan bütçe', tl(s.cash - price), positive(s.cash - price)) +
            action('buy:buy:' + propertyId, 'Satın al', 'KeyRound', 'primary', price > s.cash) +
            action('open:chain', 'Pazara dön', '', 'secondary'),
        )
      )
    }
    case 'news':
      return (
        (!s.decision ? decision() : '') +
        section('Bodrum günlüğü', calendar(s.day)) +
        box(
          '<b>' +
            (m.fest || 'Kıyıdan haberler') +
            '</b>' +
            p(
              (m.rain
                ? 'Yağış nedeniyle açık hava talebi zayıfladı. '
                : m.weekend
                  ? 'Hafta sonu talebi güçlendi. '
                  : '') +
                'Bahçe odalarında piyasa ortalaması ' +
                tl(4600 * m.index) +
                '.',
            ) +
            action('open:deal', 'Bugünün kontratları', 'Handshake', 'secondary'),
        ) +
        s.notes
          .slice(0, 15)
          .map(([d, n]) => row(n, calendar(d), ''))
          .join('')
      )
    case 'close':
      return (
        pic(
          5,
          'Günü bitir',
          calendar(s.day, { day: 'numeric', month: 'long', year: 'numeric' }).toLocaleUpperCase('tr'),
        ) +
        summary(q) +
        (!s.decision ? decision() : '') +
        box(
          line('Mevcut kasa', cash(s.cash)) +
            line('Kapanış hareketi', signed(q.flow)) +
            line('Beklenen kasa', cash(s.cash + q.flow), positive(s.cash + q.flow)),
        ) +
        action('finish', 'Günü tamamla', 'ChevronsRight', 'primary', !s.decision) +
        (!s.decision ? p('Önce günün kararını ver.') : '') +
        action('open:finance', 'Hesap dökümü', 'Receipt', 'secondary')
      )
    case 'report':
      return (
        pic(
          5,
          report.yearly != null ? 'Yıl sonu' : 'Gece denetimi',
          calendar(report.day, { day: 'numeric', month: 'long', year: 'numeric' }).toLocaleUpperCase('tr'),
        ) +
        summary(report.q) +
        (report.yearly != null ? box(line('Yıllık faaliyet sonucu', signed(report.yearly))) : '') +
        box(
          line('Günlük nakit değişimi', signed(report.flow), positive(report.flow)) +
            line('Yeni bakiye', cash(s.cash)) +
            line('Misafir puanı', num(report.rating, 2) + ' / 10') +
            p('“' + report.review + '”'),
        ) +
        report.earned.map((t) => p(t)).join('') +
        action('dismiss', calendar(s.day) + ' · Yeni güne başla', 'Sun') +
        section('Kapanış detayları') +
        breakdown(report.q) +
        report.changes.map(([label, v]) => line(label, signed(v))).join('')
      )
    case 'over':
      return (
        pic(5, 'Sezon kapandı', 'NAKİT SINIRI AŞILDI') +
        p('Kasa −500.000 ₺ altına düştü. Yeni kariyerinde avans ve kredi seçeneklerini değerlendir.') +
        line('İşletilen gün', s.day - 1) +
        line('Kasa', tl(s.cash)) +
        action('reset', 'Yeni kariyer başlat', 'RotateCcw')
      )
    case 'spots':
      return (
        section('Hızlı geçiş') +
        world.spots.map((v, i) => action('spot:' + i, v.title, v.icon, 'secondary')).join('') +
        action('leave', 'Yönetime dön', 'Map')
      )
    case 'guide':
      return (
        pic(3, 'Marea’ya hoş geldin', 'YÖNETİCİ EL KİTABI') +
        [
          'Lobide misafirin isteğine cevap ver. Sol üstteki bayraktan hedefleri takip et.',
          'Fiyatlar ekranında rakiplerle karşılaştır. Doluluk, ciro ve personel ihtiyacını birlikte izle.',
          'Kontrat masasında garantili gece sat. Acente avansı nakit sağlar, toplam gelirini ikiye katlamaz.',
          'Günü bitir ile hesabı kapat veya sol alttan zamanı başlat. Saat 23.00’te kapanış açılır. Menü açıkken saat durur.',
          'Yaz kârını bakıma, eğitime ve yeni otellere yatır. Kışın fiyatları mevsime uyarla.',
          '3B Gezinti’de sürükleyerek bak, W A S D veya ekran çubuğuyla yürü. Altın anahtara yaklaşıp dokun. Her gün yeni bir yerde. Ardından oku izle ve günün teslimatını yap.',
        ]
          .map((t, i) => row('0' + (i + 1), t, ''))
          .join('') +
        action('open:lobby', 'Lobiye git', 'ConciergeBell')
      )
    case 'import':
      return box(
        '<h2>Kariyere dön</h2>' +
          line('Tarih', calendar(imported.day, { day: 'numeric', month: 'long', year: 'numeric' })) +
          line('Kasa', tl(imported.cash)) +
          p('Devam edersen dosyadaki kariyer mevcut kaydının yerini alır.') +
          action('restore', 'Bu kaydı yükle', 'Save') +
          action('open:settings', 'Vazgeç', '', 'secondary'),
      )
    case 'settings':
      return (
        section('Oyun seçenekleri') +
        box(
          row(
            'Deniz sesi',
            muted ? 'Kapalı' : 'Açık',
            iconBtn('sound', muted ? 'VolumeX' : 'Volume2', 'Sesi değiştir'),
          ) +
            row(
              'Hareketi azalt',
              reduce ? 'Açık' : 'Kapalı',
              iconBtn('reduce', reduce ? 'Check' : 'Waves', 'Hareketi değiştir'),
            ) +
            row(
              '3B grafikler',
              quality ? 'Yüksek' : 'Dengeli',
              iconBtn('quality', 'SlidersHorizontal', 'Kaliteyi değiştir'),
            ),
        ) +
        action('open:guide', 'Nasıl oynanır?', 'BookOpen', 'secondary') +
        section('Kariyer', s.day + '. gün') +
        p(
          broken
            ? 'Otomatik kayıt kullanılamıyor. Bu tarayıcıdaki site verilerini kontrol et.'
            : 'Bu cihazın tarayıcısına otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.',
        ) +
        action('save', 'Şimdi kaydet', 'Save', 'secondary', broken) +
        action('download', 'Kayıt dosyasını indir', 'Download', 'secondary') +
        action('loadfile', 'Dosyadan geri yükle', 'RotateCcw', 'secondary') +
        action('open:reset', 'Yeni kariyer', 'RotateCcw', 'secondary') +
        p('MAREA · HOTEL EMPIRE  1.0   /   Three.js')
      )
    case 'reset':
      return box(
        '<h2>Yeniden başla</h2>' +
          p('Mevcut ilerlemen silinecek. 36 oda ve 1.250.000 ₺ ile başlarsın.') +
          action('reset', 'İlerlemeyi sil ve başla', 'RotateCcw') +
          action('open:settings', 'Vazgeç', '', 'secondary'),
      )
  }
  return ''
}
const titles = {
  import: 'Kariyeri yükle',
  gm: 'Genel müdür',
  gmReport: 'Devir raporu',
  rank: 'Zincirler',
  home: 'Genel bakış',
  rates: 'Fiyat yönetimi',
  lobby: 'Ön büro',
  tasks: 'Kariyer hedefleri',
  deal: 'Satış & kontrat',
  team: 'Personel',
  invest: 'Yatırımlar',
  food: 'Restoran',
  pool: 'Havuz & spa',
  finance: 'Finans',
  forecast: 'Takvim',
  chain: 'Otel zinciri',
  property: 'Yeni şube',
  loan: 'Kredi',
  news: 'Bildirimler',
  close: 'Gün sonu',
  report: 'Günlük rapor',
  over: 'Kariyer özeti',
  settings: 'Ayarlar',
  reset: 'Yeni kariyer',
  guide: 'Oyun rehberi',
  spots: 'Tesisi gez',
}
let propertyId = 0
function show(id = '', preserve = false) {
  if (s.over) id = 'over'
  const scroll = preserve ? $('body')?.scrollTop || 0 : 0
  panel = id
  if (id === 'news') s.seen = s.day
  $('overlay').hidden = !id
  $('panel').className = ['close', 'report', 'reset', 'loan', 'over', 'property'].includes(id) ? 'center' : ''
  if (id) {
    world?.stop()
    $('panel').innerHTML =
      `<div class="panelhead"><h1 id="panel-title">${titles[id]}</h1>${id === 'over' ? '' : iconBtn('dismiss', 'X', 'Kapat')}</div><div id="body">${content(id)}</div>`
    $('body').scrollTop = scroll
  }
  draw()
}
function enter(i = 0) {
  if (!world) {
    try {
      world = createWorld($('world'), { quality, moveButton })
    } catch (error) {
      console.error(error)
      toast('3B gezinti için WebGL 2 destekli tarayıcı gerekiyor.')
      return
    }
  }
  walk = true
  clean = false
  map.setActive(false)
  world.resize()
  world.spot(i)
  show()
}
function leave() {
  if (world) world.stop()
  walk = false
  clean = false
  map.setActive(true)
  show()
}
function finish() {
  report = E.advance(s)
  speed = 0
  save()
  chime(true)
  show('report')
}
function command(value) {
  const [a, b, c] = value.split(':'),
    i = Number(b),
    j = Number(c)
  if (s.over && a !== 'reset') return
  let msg = '',
    next = panel,
    stay = true
  switch (a) {
    case 'open':
      show(b)
      return
    case 'dismiss':
      show()
      return
    case 'center':
      walk ? world.spot(0) : map.reset()
      return
    case 'clean':
      clean = !clean
      draw()
      return
    case 'zoom':
      map.scale(i ? 1.25 : 0.8)
      return
    case 'walk':
      enter(i || 0)
      return
    case 'leave':
      leave()
      return
    case 'spot':
      world.spot(i)
      show()
      return
    case 'interact': {
      const n = world.nearest()
      if (n.act === 'key' && s.found !== s.day) {
        s.found = s.day
        E.book(s, 'Kayıp anahtar', 15500)
        s.rating = Math.min(10, s.rating + 0.04)
        msg = 'Anahtarı teslim ettin · +15.500 ₺'
        chime(true)
      } else if (n.act === 'pickup') {
        s.picked = s.day
        msg = 'Teslim aldın. Oku takip ederek misafire ulaştır.'
        chime()
      } else if (n.act === 'deliver' && s.served !== s.day && s.picked === s.day) {
        s.served = s.day
        E.book(s, world.order()[0], 9100)
        s.rating = Math.min(10, s.rating + 0.075)
        msg = 'Sipariş teslim edildi · +9.100 ₺'
        chime(true)
      } else {
        show(n.act)
        return
      }
      break
    }
    case 'speed':
      speed = i
      draw()
      return
    case 'finish':
      finish()
      return
    case 'sound':
      muted = !muted
      if (!muted) audio()
      else if (ac) ac.suspend()
      break
    case 'quality':
      quality = 1 - quality
      world?.quality(quality)
      break
    case 'reduce':
      reduce = !reduce
      break
    case 'save':
      save()
      if (!broken) toast('Kariyer kaydedildi.')
      return
    case 'mode':
      gmMode = i
      break
    case 'delegate':
      gmReport = E.delegate(s, i, gmMode)
      if (gmReport) {
        speed = 0
        next = 'gmReport'
        stay = false
        chime(true)
      }
      break
    case 'loadfile':
      $('file').click()
      return
    case 'restore':
      if (imported) {
        s = imported
        imported = null
        speed = 0
        broken = false
        leave()
        save()
        toast('Kariyer yüklendi.')
      }
      return
    case 'download': {
      const url = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' })),
        el = document.createElement('a')
      el.href = url
      el.download = 'marea-gun-' + s.day + '.json'
      el.click()
      setTimeout(() => URL.revokeObjectURL(url), 3000)
      return
    }
    case 'reset':
      s = E.fresh()
      speed = 0
      broken = false
      report = null
      leave()
      save()
      toast('Yeni kariyer başladı.')
      return
    case 'rate':
      s.auto = false
      s.rates[i] = clamp(s.rates[i] + j * [200, 250, 400][i], E.base[i] * 0.4, E.base[i] * 2.2)
      break
    case 'recommend':
      s.rates = E.recommended(s)
      msg = 'Piyasa fiyatları uygulandı.'
      break
    case 'auto':
      s.auto = !s.auto
      if (s.auto) s.rates = E.recommended(s)
      break
    case 'set':
      s[b] = j
      break
    case 'staff':
      if (s.cash < 4000) {
        msg = 'Kasa yetersiz.'
        break
      }
      s.staff[i] += j
      E.book(s, E.departments[i] + ' · kadro değişimi', -4000)
      break
    case 'choose':
      E.choose(s, i)
      msg = 'Kararın uygulandı.'
      break
    case 'counter':
      msg = E.counter(s, i)
        ? 'Acente yeni fiyatı kabul etti. İmza bekleniyor.'
        : 'Acente görüşmeyi sonlandırdı.'
      break
    case 'sign':
      if (E.sign(s, i)) {
        msg = 'İmzalandı · Avans kasaya girdi.'
        chime(true)
      }
      break
    case 'buy':
      msg = E.purchase(s, b, j)
      if (!msg) {
        chime()
        msg = 'İşlem tamamlandı.'
        if (b === 'buy') {
          next = 'chain'
          tab = 1
          stay = false
        }
      }
      break
    case 'tab':
      tab = i
      break
    case 'property':
      propertyId = i
      next = 'property'
      stay = false
      break
    case 'borrow':
      if (E.borrow(s)) msg = 'Kredi kasaya aktarıldı.'
      next = 'finance'
      stay = false
      break
    case 'repay':
      if (s.cash >= s.debt) {
        E.book(s, 'Kredi erken kapama', -s.debt)
        s.term = 0
        s.debt = 0
        msg = 'Borcun kapandı.'
      }
      break
    default:
      return
  }
  const prizes = E.reward(s)
  if (prizes.length) {
    msg = 'Hedef tamamlandı · ' + prizes.join(' / ')
    chime(true)
  }
  if (msg) toast(msg)
  save()
  show(next, stay)
}
$('file').addEventListener('change', async (e) => {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  try {
    if (file.size > 2000000) throw Error()
    const data = JSON.parse(await file.text())
    if (!E.validSave(data)) throw Error()
    E.quote(data)
    E.mission(data)
    E.offers(data)
    imported = data
    show('import')
  } catch {
    toast('Geçerli bir Marea kayıt dosyası seç.')
  }
})
document.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (button && !button.disabled) command(button.dataset.act)
  else if (e.target === $('overlay')) show()
})
document.addEventListener('keydown', (e) => {
  if (e.repeat) return
  if (e.code === 'Escape') {
    if (panel) show()
    else if (clean) command('clean')
    else if (walk) leave()
    return
  }
  if (panel) {
    if (e.key === 'Tab') {
      const a = [...$('panel').querySelectorAll('button:not(:disabled)')],
        i = a.indexOf(document.activeElement)
      if (a.length) {
        e.preventDefault()
        a[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + a.length) % a.length].focus()
      }
    }
    return
  }
  if (walk && e.code === 'KeyE') command('interact')
  if (e.code === 'Space' && !e.target.closest('button')) {
    e.preventDefault()
    command('speed:' + (speed ? 0 : 1))
  }
  if (e.code === 'KeyH') command('clean')
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    save()
    world?.stop()
    ac?.suspend()
  } else if (!muted) ac?.resume()
  last = performance.now()
})
window.addEventListener('pagehide', save)
let last = performance.now(),
  saved = last,
  lastHour = -1
function loop(t) {
  requestAnimationFrame(loop)
  const dt = Math.min(0.25, (t - last) / 1000)
  last = t
  if (document.hidden) return
  if (!panel && speed && !s.over) {
    s.minute += dt * speed * 4
    if (s.minute >= 1380) {
      s.minute = 1380
      speed = 0
      clean = false
      save()
      show('close')
    }
    const v = Math.floor(s.minute)
    if (lastHour !== v) {
      $('hour').textContent = timeStr(v)
      if (v >= 1140 && lastHour < 1140) draw()
      lastHour = v
    }
    if (t - saved > 5500) {
      save()
      saved = t
    }
  }
  if (walk) world.frame(dt, t, s.minute, !!panel, reduce)
  else map.paint(t, s.minute, rainToday, reduce)
}
show()
if (broken) toast('Yerel kayda erişilemiyor. Ayarları kontrol et.')
window.addEventListener('load', () => $('load').classList.add('ready'))
setTimeout(() => $('load').classList.add('ready'), 3500)
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./offline.js', { scope: './' }).catch(() => {})
}
requestAnimationFrame(loop)
