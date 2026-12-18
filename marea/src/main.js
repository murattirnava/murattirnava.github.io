import {practice} from './arrivals.js'
import * as Visits from './rituals.js'
import * as Outings from './outings.js'
import * as Stay from './stays.js'
import * as Life from './life.js'
import {toggle} from './allotment.js'
import * as Mobile from './mobile.js'
import * as Phone from './pocket.js'
import * as Away from './away.js'
import { vault } from './vault.js'
const nativeStore=!!globalThis.webkit?.messageHandlers?.marea || location.protocol==='file:'
const slot=nativeStore ? 1 : [1,2,3].find(n=>n===Number(Mobile.pref('slot',1))) || 1
let journal, recovered=false, sprint=false
function applySize(){
  document.documentElement.style.setProperty('--pkFont',Mobile.pref('large','0')==='1'?'16px':'')
}
applySize()
import { restaurant } from './restaurant.js'
import { duty } from './duty.js'
import { club } from './club.js'
import * as Rf from './reef.js'
import * as Cove from './coast.js'
import { builder } from './builder.js'
import * as N from './night.js'
import { reception } from './reception.js'
import { parcels, projects, lotQuote } from './district.js'
import { drive } from './drive.js'
import { marina, sail } from './marina.js'
import { createRun, refit } from './voyage.js'
import * as A from './atelier.js'
import * as S from './season.js'
import { desk, titles as deskTitles } from './desk.js'
import { collection, branchNav, facade } from './collection.js'
import * as E from './engine.js'
import { money as tl, pct, number as num, calendar, clamp, sum } from './engine.js'
import { icon as I } from './icons.js'
import { setupMap } from './map.js'
import { createWorld } from './world.js'
const $ = (id) => document.getElementById(id),
  map = setupMap(),
  key = nativeStore ? 'marea.hotel.v1' : 'marea.mobile3.'+slot
import * as G from './galas.js'
import { invite, confirmPrice } from './invite.js'
import { playGala } from './show.js'
let priceIdx = 0
let seaFrame
let preview = -1,
  acquisition = 0
let gmMode = 0,
  gmReport,
  imported,
  broken = false
function read() {
  try {
    journal=vault(localStorage,key,slot===1 && !nativeStore ? 'marea.hotel.v1' : undefined)
    const data=journal.load()
    recovered=journal.recovered()
    return data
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
  quality = Mobile.profile.fps===60,
  tab = 0
let timeout,
  ac,
  ambient,
  fx,
  rainToday = false
function save() {
  try {
    if (broken) return
    journal.write(s)
    return true
  } catch (error) {
    broken = true
    toast(error.message==='stale'?'Kayıt başka sekmede değişti. Yeniden yükle.':'Kayıt başarısız. Kariyeri dosyaya aktar.')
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
  if(full) globalThis.MareaAndroid?.pulse()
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
  ['season', 'Award', 'Sezon'],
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
const timeStr = (n) =>
  [Math.floor(n / 60), Math.floor(n % 60)].map((v) => String(v).padStart(2, '0')).join(':')
function activeSite() {
  return preview >= 0 ? preview : E.current(s)
}
function draw() {
  const id = activeSite(),
    isBranch = id >= 0
  const q = E.quote(s),
    shown = isBranch ? E.branchQuote(s, id) : q
  map.property(id)
  $('hotelHud').innerHTML = isBranch && !walk ? hotels.hud(s, id, shown) : ''
  $('hotelHud').hidden = !isBranch || walk

  const unread = !s.decision || s.seen !== s.day
  rainToday = q.m.rain
  $('app').className =
    (walk ? 'walk ' : '') +
    (clean ? 'clean ' : '') +
    (panel ? 'open ' : '') +
    (isBranch ? 'branch ' : '') +
    (preview >= 0 ? 'preview ' : '')
  $('head').innerHTML = walk
    ? ''
    : btn(
        'portfolio',
        `<span class="emblem"></span><span>MAREA<small>${isBranch ? E.properties[id].name.toLocaleUpperCase('tr') : 'BODRUM · 3.0.0 β7'}</small></span>${I('ChevronDown', 14)}`,
        'brand',
      ) +
      `<div class="stats glass">${metric('open:finance', 'Wallet', s.owned.length ? 'Grup kasası' : 'Kasa', cash(s.cash), s.cash < 0 ? 'bad' : '')}${metric(isBranch ? 'open:priceDesk' : 'open:rates', 'BedDouble', 'Doluluk', pct(shown.occ) + '<em>' + (shown.sold instanceof Array ? shown.count : shown.sold) + '/' + shown.rooms + '</em>')}${metric(isBranch ? 'open:serviceDesk' : 'open:team', 'Star', 'Puan', num(isBranch ? shown.rating : s.rating) + '<em>/ 10</em>')}</div>
 <div class="tools">${iconBtn('open:phone','Smartphone','Pocket CEO','glass pocketBtn')}${iconBtn('sound', muted ? 'VolumeX' : 'Volume2', muted ? 'Sesi aç' : 'Sesi kapat', 'glass sound')}${btn('open:news', I('Bell') + (unread ? dot : ''), 'glass icon', 'aria-label="Bildirimler" title="Bildirimler"')}${iconBtn('open:settings', 'Settings', 'Ayarlar', 'glass')}</div>`
  const goal = E.mission(s)
  $('mission').innerHTML = btn(
    'open:tasks',
    `<span class="medal">${I('Flag', 19)}</span><span><small>HEDEF ${String(s.goal + 1).padStart(2, '0')}</small><b>${goal[0]}</b></span>${I('ChevronRight', 16)}`,
    'goal glass',
  )
  if (!walk && !isBranch) {
    const title = S.leagues[s.season?.league || 0] + ' Ligi',
      day = S.lap(s)
    $('mission').innerHTML += btn(
      'open:season',
      I('Award', 17) +
        '<span>' +
        title +
        ' · ' +
        day +
        '/28<i style="width:' +
        (day / 28) * 100 +
        '%"></i></span>' +
        I('ChevronRight', 14),
      'seasonChip glass',
    )
    const gb = G.pending(s)
    $('mission').innerHTML += btn(
      'open:gala',
      I(G.client(s).icon, 17) +
        (gb
          ? gb.choice < 0
            ? 'Davet · ' + (Number(gb.city) + Number(gb.sea)) + '/2'
            : 'Sahneye dön'
          : 'İskele Geceleri') +
        I('ChevronRight', 14),
      'gChip glass',
    )
    $('mission').innerHTML += btn(
      'cove',
      I('Construction', 17) + 'Kıyı Mimarı' + I('ChevronRight', 14),
      'gChip glass cvHome',
    )
    $('mission').innerHTML += btn(
      'reef',
      I('Waves', 17) + 'Resif Kulübü' + I('ChevronRight', 14),
      'gChip glass reefHome',
    )
  }
  $('pins').innerHTML =
    walk || isBranch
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
  $('camera').innerHTML = walk
    ? ''
    : clean
      ? iconBtn('clean', 'Eye', 'Kontrolleri göster', 'glass')
      : `<div class="glass camgroup">${iconBtn('zoom:1', 'Plus', 'Yakınlaş') + iconBtn('zoom:0', 'Minus', 'Uzaklaş')}${iconBtn('center', 'Focus', 'Kamerayı ortala')}${iconBtn('clean', 'EyeOff', 'Kontrolleri gizle')}</div>`
  $('clock').innerHTML =
    `<div class="clockcard glass">${btn('open:forecast', `<span class="weather">${I(q.m.rain ? 'CloudRain' : s.minute >= 1140 ? 'Moon' : 'Sun', 22)}<span>${q.m.temperature}°</span></span><span class="when"><b id="date">${calendar(s.day, { day: 'numeric', month: 'short' })} · ${calendar(s.day, { weekday: 'short' })}</b><span id="hour">${timeStr(s.minute)}</span></span>`, 'time')}<div class="time-tools">${[0, 1, 3, 8].map((v, i) => btn('speed:' + v, i > 1 ? v + '×' : I(i ? 'Play' : 'Pause', 15), speed === v ? 'selected' : '', `aria-label="${['Duraklat', 'Oynat', '3 kat hız', '8 kat hız'][i]}"`)).join('')}</div></div>`
  $('end').innerHTML = walk
    ? ''
    : (!isBranch
        ? btn(
            'night',
            I('KeyRound', 17) +
              (s.night?.job?.due === s.day
                ? 'Sözün var'
                : N.table(s).length === 3
                  ? 'Vardiya özeti'
                  : 'Gece Vardiyası'),
            'tour glass nightGo',
          )
        : '') +
      btn('city', I('CarFront', 18) + 'Bodrum', 'tour glass cityGo') +
      btn('open:marina', I('Sailboat', 18) + 'Mavi Rota', 'tour glass charter') +
      btn('walk', I('Footprints', 18) + '3B Gezinti', 'tour glass') +
      btn('open:close', 'Günü bitir' + I('ChevronsRight', 21), 'finish')

  if (isBranch && !walk)
    $('mission').innerHTML = btn(
      'portfolio',
      I('Building2', 16) + ' Otellerim ' + I('ChevronDown', 14),
      'goal glass',
    )
  document.querySelector('nav').innerHTML = (isBranch ? branchNav : views)
    .map(([id, ic, name]) =>
      btn('open:' + id, I(ic, 22) + '<span>' + name + '</span>', panel === id ? 'current' : ''),
    )
    .join('')
  if (walk && world) {
    $('camera').innerHTML = clean
      ? iconBtn('clean', 'Eye', 'Kontrolleri göster', 'glass')
      : `<div class="glass camgroup">${iconBtn('sound', muted ? 'VolumeX' : 'Volume2', muted ? 'Sesi aç' : 'Sesi kapat')}${iconBtn('center', 'Focus', 'Havuz terası')}${iconBtn('clean', 'EyeOff', 'Kontrolleri gizle')}</div>`
    world?.joy(0, 0)
    const b = isBranch ? E.branchState(s, id) : null
    const terrain = isBranch ? { ...s, level: [0, 0, b.projects[1], 0, b.projects[0], b.projects[2], 0] } : s
    world.update(terrain, shown, id, preview >= 0)
    tourInfo(world.nearest())
  }
}
function miniMap() {
  if (world.upstairs())
    return btn(
      'open:spots',
      `<svg viewBox="-24 -15 18.4 14" class="tourMap" aria-hidden="true">
   <rect x="-22.48" y="-13.65" width="15.36" height="11.32" rx=".44" fill="#538284"/>
   <path d="M-22.4 -4.4H-7.2M-17.4 -13.5V-9.5M-17.4 -6.7V-4.4" fill="none" stroke="#153747" stroke-width=".24"/>
   <g fill="#b2c7b8">
   <rect x="-21.45" y="-13.25" width="2.92" height="2.65"/><rect x="-16.71" y="-12.97" width="3.78" height="1.23"/>
   <circle cx="-14.82" cy="-10.37" r=".8"/>
   <rect x="-8.61" y="-9.67" width=".99" height="3.16"/>
   </g>
   <path d="M-10.32 -13.37h1.94" stroke="#ffcf78" stroke-width=".29"/>
   <polyline id="trace" stroke="#ffe2a8" stroke-width=".28" fill="none"/>
   <g id="here"><circle r=".97" fill="#132c36"/><path fill="#ffe2a8" d="M0 -.96L.712 .72L0 .39L-.712 .72Z"/></g>
 </svg><b>${I('Layers', 13)} 1. kat</b>`,
      'minimap glass',
      'aria-label="Kat planı ve yürüyüş rotaları"',
    )
  return btn(
    'open:spots',
    `<svg viewBox="-34 -17 68 56" class="tourMap" aria-hidden="true">
 <rect x="-32.8" y="-14" width="65.6" height="33.4" rx="2" fill="#376168"/>
 <path d="M0 19V37" stroke="#c9a982" stroke-width="3.4"/>
 <g fill="#92aa9f"><rect x="-27.5" y="-14" width="55" height="11" rx=".8"/><rect x="17" y=".8" width="14" height="13" rx="1"/></g>
 <path d="M-12 -14V-3M-7 -14V-3M7 -14V-3M12.2 -14V-3M17.4 -14V-3M22.6 -14V-3" stroke="#163b41" stroke-width=".85"/>
 <rect x="-13" y="6" width="26" height="10" rx=".9" fill="#62cadd"/>
 <path d="M-10 -6.3H20M0 -6V2H14.1V17.4H0V19.5" fill="none" stroke="#ffedcb" stroke-width=".58" opacity=".61"/>
 <polyline id="trace" stroke="#ffe1a6" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
 <g id="here"><circle r="4.1" fill="#132c36"/><path fill="#ffe2a8" d="M0 -4L3 3L0 1.65L-3 3Z"/></g>
 </svg><b>${I('MapPin', 13)} Kat planı</b>`,
    'minimap glass',
    'aria-label="Kat planı ve yürüyüş rotaları"',
  )
}
function planPanel() {
  const up = world.upstairs(),
    order = up ? [10, 13, 11, 12] : [1, 4, 7, 9, 8, 3, 0, 2, 5, 14]
  const label = activeSite() === -1 ? 'Marea Bodrum' : E.properties[activeSite()].name
  return (
    section(label) +
    p(
      'Bir bölüme yürüyebilir veya doğrudan geçebilirsin. Serbest gezmek için zemine dokun, bakmak için sürükle.',
    ) +
    action('lift', up ? 'Asansör · Lobiye in' : 'Asansör · İmza süitine çık', 'Layers') +
    (!up && preview < 0 && s.served !== s.day
      ? action('go:-1', 'Göreve yürü', 'Navigation', 'secondary')
      : '') +
    `<div class="planRows">${order
      .map((i) => {
        const loc = world.spots[i]
        return `<div>${I(loc.icon, 18)}<b>${loc.title}</b>${btn('go:' + i, I('Footprints', 15) + ' Yürü')}${btn('spot:' + i, 'Geç ' + I('ArrowRight', 14))}</div>`
      })
      .join('')}</div>` +
    action('spot:6', 'Havadan bakış', 'Camera', 'secondary') +
    action('leave', preview >= 0 ? 'Pazara dön' : 'Yönetime dön', 'ArrowLeft', 'secondary')
  )
}
function tourInfo(location) {
  if (!walk) return
  const [thing, from, to] = world.order(),
    found = s.found === s.day,
    done = s.served === s.day
  const prompt = done
    ? 'Günün görevleri tamam'
    : found
      ? thing + ' · ' + (s.picked === s.day ? to : from)
      : 'Anahtar · ' + world.clue()
  const id = activeSite(),
    title = id >= 0 ? E.properties[id].name : 'Marea Bodrum'
  const aerial = location === world.spots[6],
    up = world.upstairs()
  $('tourHud').innerHTML =
    `<div class="tourTop">${btn('open:spots', I('Map', 19) + '<span><small>' + (preview >= 0 ? 'ÖN İZLEME' : 'TESİS TURU') + '</small>' + title + '</span>' + I('ChevronDown', 14), 'tourTitle glass')}${btn('leave', I('ArrowLeft', 16) + (preview >= 0 ? 'Pazara dön' : 'Otele dön'), 'tourBack glass')}</div>` +
    (up
      ? btn('lift', I('Layers', 16) + ' 1. kat · Lobiye in', 'glass', 'id="walktip"')
      : preview >= 0
        ? ''
        : btn(
            'go:-1',
            I(done ? 'Check' : found ? 'ConciergeBell' : 'KeyRound', 16) +
              prompt +
              (done
                ? ''
                : '<span id="guideArrow">' + I('Navigation', 15) + '</span><span id="distance"></span>'),
            'glass',
            'id="walktip"' + (done ? ' disabled' : ''),
          )) +
    `<div id="stick"><span></span></div><div id="walkhelp">${aerial ? 'Sürükle ve tesisi incele' : 'Zemine dokun ve yürü  ·  Sürükle ve etrafa bak'}</div>` +
    btn('halt', '<span></span>' + I('X', 15), 'glass', 'id="nowWalking" hidden') +
    btn('open:diary', I('MessageCircle', 16) + S.story(s).name + ' ile konuş', 'glass', 'id="meet" hidden') +
    (aerial?'':btn('sprint',sprint?'Yürü':'Koş','glass','id="runMode" aria-pressed="'+sprint+'"')) +
    miniMap() +
    btn('interact', '', 'interact glass')
  moveButton(location)
  world.renderPlan()

  const stick = $('stick')
  let activeStick=null
  function move(e) {
    const box = stick.getBoundingClientRect(),
      x = e.clientX - box.left - box.width / 2,
      y = e.clientY - box.top - box.height / 2,
      n = Math.max(30, Math.hypot(x, y))
    stick.firstElementChild.style.transform = `translate(${(x / n) * 29}px,${(y / n) * 29}px)`
    world.joy(x / n, y / n)
  }
  stick.onpointerdown = (e) => {
    if(activeStick!==null)return
    activeStick=e.pointerId
    stick.setPointerCapture(e.pointerId)
    move(e)
  }
  stick.onpointermove = (e) => {
    if (stick.hasPointerCapture(e.pointerId)) move(e)
  }
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
    if(activeStick!==e.pointerId)return
    activeStick=null
    stick.firstElementChild.style.transform = ''
    world.joy(0, 0)
  }
}
function moveButton(location) {
  const el = $('tourHud').querySelector('.interact')
  const h = S.story(s),
    vip = $('meet')
  if (vip) vip.hidden = preview >= 0 || activeSite() !== -1 || h.done || meeting() !== h.spot
  if (el)
    el.innerHTML =
      location.act === 'lift'
        ? I('Layers', 17) + (world.upstairs() ? 'Lobiye in' : 'Süite çık')
        : preview >= 0
          ? I('MapPin', 17) + location.title + I('ChevronRight', 15)
          : I(location.icon, 19) + location.title + '<kbd>E</kbd>'
}
const section = (title, aside = '') => `<div class="section"><h3>${title}</h3><span>${aside}</span></div>`
const p = (txt) => '<p>' + txt + '</p>'
const line = (label, value, cls = '') =>
  `<div class="line"><span>${label}</span><b class="${cls}">${value}</b></div>`
const tile = (label, value, cls = '') =>
  `<div><small>${label}</small><strong class="${cls}">${value}</strong></div>`
const tiles = (...a) => '<div class="tiles">' + a.join('') + '</div>'
const box = (content, cls = '') => `<article class="${cls}">${content}</article>`
const pic = (id, title, sub) =>
  id === 5 && E.current(s) >= 0
    ? `<div class="postcard cover">${facade(E.current(s))}<div class="cardName"><small>${sub}</small><h2>${title}</h2></div></div>`
    : `<div class="pic pic${id}"><small>${sub}</small><h2>${title}</h2></div>`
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
function developments(q) {
  if (!s.city?.plots.some((v) => v.paid)) return ''
  return (
    section('Bodrum yatırımları', tl(q.district) + ' / gün') +
    s.city.plots
      .map((lot, i) => {
        if (!lot.paid) return ''
        const name = parcels[i].name
        const info = lotQuote(s, i, q.m)
        return box(
          line(name, lot.plan ? projects[lot.plan - 1].name : 'Boş arsa') +
            line('Tapu ve inşaat', tl(lot.paid + (projects[lot.plan - 1]?.cost || 0))) +
            (info.rooms
              ? line('Satılan oda · ' + info.sold + ' / ' + info.rooms, tl(info.rate) + ' / gece') +
                line('Bugünkü kâr', signed(info.profit), positive(info.profit))
              : lot.plan
                ? line('Açılış', calendar(lot.open))
                : '') +
            (info.rooms?action('cityWalk:'+i,'Otele gir','Footprints','secondary'):'')+
            action('city:' + (5 + i), 'Tesise git', 'CarFront', 'secondary'),
        )
      })
      .join('') +
    line('Kapanan günler · toplam faaliyet kârı', signed(s.city.net), positive(s.city.net)) +
    p(
      'Şehir otellerinin net sonucu günlük kâra dahildir. Arsa ve inşaat bedelleri satın aldığın gün kasadan düşer.',
    )
  )
}
function breakdown(q) {
  return box(
    line('Bireysel satış', tl(q.individual)) +
      line('Acente oda geliri', tl(q.deal)) +
      (q.confirmed?line('Bireysel gelire dahil sabit fiyatlı oda',tl(q.confirmed)):'') +
      line('Ek hizmetler', tl(q.extra)) +
      line('Kanal komisyonu', tl(-q.fee)) +
      line('Oda ve servis giderleri', tl(-q.serviceCost)) +
      line('Maaşlar', tl(-q.payroll)) +
      line('Sabit giderler', tl(-q.fixed+q.upkeep)) +
      line('Enerji, sigorta ve yenileme · 28 günde tam gider', tl(-q.upkeep)) +
      (q.branch ? line('Diğer oteller · net', tl(q.branch)) : '') +
      (q.reef ? line('Resif Kulübü', tl(q.reef)) : '') +
      (q.coast ? line('Kıyı otelleri · net', tl(q.coast)) : '') +
      (q.district ? line('Şehir otelleri · net', tl(q.district)) : '') +
      (q.installment ? line('Kredi faizi', tl(-3000)) : '') +
      '<hr>' +
      line('Faaliyet sonucu', signed(q.profit), positive(q.profit)) +
      (q.outing ? line(q.outing.place+' · ödenmiş avans',tl(q.outing.bus)) : '') +
      (q.deferred ? line('Vadeli satış · henüz tahsil edilmedi',tl(-q.deferred)) : '') +
      (q.collection ? line('Acente tahsilatı',tl(q.collection)) : '') +
      (q.offset ? line('Avans mahsubu', tl(-q.offset)) : '') +
      (q.installment ? line('Anapara ödemesi', tl(-25000)) : '') +
      line('Kapanışta kasaya yansıyacak', signed(q.flow), positive(q.flow)),
  )
}
function summary(q, site) {
  if (site)
    return (
      section(E.properties[site.id].name) +
      tiles(
        tile('Doluluk', pct(site.occ)),
        tile('Gecelik', tl(site.rate)),
        tile('Şube kârı', signed(site.profit), positive(site.profit)),
      ) +
      box(line('Grup kârı', signed(q.profit), positive(q.profit)))
    )
  return tiles(
    tile('Doluluk', pct(q.occ)),
    tile('Ort. fiyat', tl(q.adr)),
    tile(s.owned.length ? 'Grup kârı' : 'Kâr', signed(q.profit), positive(q.profit)),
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
const hotels = collection({ btn, action, box, section, line, tiles, tile, bar, p, positive, cash, signed })
const architect = A.atelier({ btn, action, section, line, bar, box, p, signed })
const office = desk({ btn, action, section, line, box, bar, p, signed, positive, cash })
const meeting = () => (walk && world ? world.besideGuest() : -1)
function content(id) {
  if (branchNav.slice(0, 6).some((item) => item[0] === id)) return hotels.sitePanel(s, E.current(s), id)
  const q = E.quote(s),
    m = q.m
  if (Object.hasOwn(deskTitles, id)) return office.render(id, s, q, meeting())
  const payment = N.forecast(s, q)
  const closing = id === 'close' ? G.closingFlow(s, E) : 0
  const actions = (items) => '<div class="buttons">' + items.join('') + '</div>'
  switch (id) {
    case 'visits':
    case 'outings':
    case 'stays':
    case 'life':
    case 'board':
    case 'phone':
    case 'partner':
    case 'lab':
    case 'apps':
    case 'away':
      return Phone.pocket(s,q,id)
    case 'waiting':
      return box('<h2>Otel müdüre emanet</h2>'+p('Uygulamayı şimdi kapatabilirsin. Her tam saatte bir oyun günü, en fazla '+s.away.days+' gün. Dönüşte süre tek sefer hesaplanır.')+action('resumeAway','Şimdi geri dön','ArrowRight'))
    case 'destinations': {
      const cards = [
        ['dinner', 'sofra', 'Gün batımı sofrası', 'Akşam ekibi · Mutfak ve servis'],
        ['duty', 'karsilama', 'Karşılama', 'Vardiyayı yönet · 3B oda teslimi'],
        ['city', 'gt', 'Bodrum GT', 'VIP transferi ve serbest sürüş'],
        ['foyer', 'lobi', 'Otelin içine gir', 'Resepsiyon, ofisler ve katlar'],
        ['reef', 'resif', 'Resif Kulübü', 'Dalış ve su altı fotoğrafçılığı'],
      ]
      return (
        '<div class="releaseCards">' +
        cards
          .map(([act, photo, label, note]) =>
            btn(
              act,
              (location.protocol === 'file:'
                ? I(
                    { sofra: 'Utensils', karsilama: 'Users', gt: 'CarFront', lobi: 'Layers', resif: 'Waves' }[
                      photo
                    ],
                    32,
                  )
                : '<img alt="" src="preview/' +
                  photo +
                  (act === 'dinner' ? '29' : act === 'duty' ? '28' : '27') +
                  '.jpg">') +
                '<span><strong>' +
                label +
                '</strong><small>' +
                note +
                '</small></span>' +
                I('ChevronRight', 18),
              'visit27',
            ),
          )
          .join('') +
        '</div>' +
        action('dismiss', 'Ana ekrana dön', 'ArrowLeft', 'secondary')
      )
    }
    case 'gala':
    case 'badges':
    case 'archive':
    case 'galaIssue':
      return invite(s, id)
    case 'galaPrice':
      return confirmPrice(s, priceIdx)
    case 'marina':
      return (
        action('reef', 'Resif Kulübü · Su altı kamerası', 'Camera') +
        marina(s, { action, box, p, section, line, tiles, tile })
      )
    case 'atelier':
      return architect.render(s)
    case 'cancelWork':
      return (
        p(
          'Bu projeyi iptal edersen ' +
            tl(A.design(s.work.id, s.work.grid).deposit) +
            ' avansın tamamını kaybedersin. Tesis pazara döner.',
        ) +
        action('abandon', 'İptal et ve avanstan vazgeç', 'X', 'secondary') +
        action('design:' + s.work.id, 'Projeye dön', 'ArrowLeft')
      )
    case 'home':
      return (
        action('open:season', 'Sezon merkezi', 'Award', 'secondary') +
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
        action('night', 'Gece Vardiyası · Anahtar teslimi', 'KeyRound') +
        action('open:diary', S.story(s).name + ' · ' + S.story(s).title, 'BookOpen', 'secondary') +
        pic(3, 'Lobi', 'MİSAFİR İLİŞKİLERİ') +
        decision() +
        section('Bugünkü konaklama') +
        box(
          line('Dolu oda', q.count + ' / ' + q.rooms) +
            line('Garantili satış', q.guaranteed + ' oda') +
            line('Tahmini misafir', Math.round(q.count * 1.84) + ' kişi'),
        ) +
        action('city', 'Otomobile bin · Bodrum', 'CarFront', 'secondary') +
        action(walk ? 'lift' : 'walk:10', 'Asansör · İmza süiti', 'Layers', 'secondary') +
        action(walk ? 'go:1' : 'walk:1', 'Lobiyi gez', 'Footprints', 'secondary') +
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
        action(
          'open:planner',
          '14 günlük satış planı' + (S.shift(s, s.day) ? ' · Bugün %' + S.shift(s, s.day) : ''),
          'CalendarDays',
        ) +
        action(walk ? 'go:4' : 'walk:4', 'Deniz süitini gez', 'Footprints', 'secondary') +
        summary(q) +
        section('Baz fiyatlar', q.count + ' / ' + q.rooms + ' oda') +
        E.categories
          .map((label, i) =>
            row(
              label,
              q.sold[i] +
                (i ? 0 : q.guaranteed) +
                '/' +
                q.inv[i] +
                ' dolu · ' +
                (S.shift(s, s.day) ? 'Satış ' + tl(q.rates[i]) + ' · ' : '') +
                'Öneri ' +
                tl(E.recommended(s)[i]),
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
        action('open:partner','28 gece · Yetki pazarlığı','Handshake') +
        action('open:gala', 'İskele Geceleri', 'Music') +
        action('open:marina', 'İskele · Mavi Rota', 'Sailboat', 'secondary') +
        action('open:auction', 'Grup ihalesi · ' + S.tender(s).title, 'Handshake') +
        action('open:planner', '14 günlük satış planı', 'CalendarDays', 'secondary') +
        section('Kontrat masası', E.free(s) + ' oda · 14 gece ortak boşluk') +
        p(
          'Bahçe Deluxe için her gece garantili satış. İmza anında avansı alırsın. Tutar her gece eşit mahsup edilir. Karşı teklifte net fiyat %5 artar, acente masadan kalkabilir.',
        ) +
        (s.contracts.length
          ? box(
              '<b>Yürürlükteki kontratlar</b>' +
                s.contracts
                  .map((c) =>
                    line(
                      c.agent + ' · ' + c.q + ' oda' + (c.start > s.day ? ' · ' + calendar(c.start) : ''),
                      c.left + ' gece × ' + tl(c.net * c.q),
                    ),
                  )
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
                  action('counter:' + c.i, 'Karşı teklif', '', 'secondary', c.q > E.free(s, c.n)),
                  action(
                    'sign:' + c.i,
                    c.q > E.free(s, c.n) ? 'Yer yok' : 'İmzala',
                    'FileSignature',
                    'primary',
                    c.q > E.free(s, c.n),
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
        action('cove', 'Kıyı Mimarı · Otel tasarla', 'Construction') +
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
        action('dinner', 'Gün batımı sofrası · Akşam servisi', 'Utensils') +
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
        action(walk ? 'go:3' : 'walk:3', 'Restoranı gez', 'Footprints', 'secondary') +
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
        actions([
          action(walk ? 'go:2' : 'walk:2', 'Havuza git', 'Waves', 'secondary'),
          action(walk ? 'go:7' : 'walk:7', 'Spaya git', 'Footprints', 'secondary'),
        ])
      )
    case 'finance':
      return (
        (s.bills?.length?box(line('Acente alacakları',tl(sum(s.bills.map(b=>b.amount))))+s.bills.map(b=>line(calendar(b.day),tl(b.amount))).join('')):'') +
        (s.gala ? action('open:archive', 'Davet neti · ' + signed(s.gala.net), 'Music', 'secondary') : '') +
        tiles(tile('Kasa', cash(s.cash)), tile('Yıllık sonuç', cash(s.yearProfit), positive(s.yearProfit))) +
        section(s.owned.length ? 'Grup tahmini' : 'Gün sonu tahmini', calendar(s.day)) +
        breakdown(q) +
        (s.ledger.length
          ? section('Kasaya işlenenler') +
            box(s.ledger.map(([d, v]) => line(d, signed(v), positive(v))).join(''))
          : '') +
        (s.bays || [])
          .map((v, i) =>
            !v.paid
              ? ''
              : box(
                  line(
                    Cove.lots[i].name,
                    v.live
                      ? Cove.opened(s, i)
                        ? signed(Cove.operate(s, i, v.live, v.rate, q.m).net) + ' / gün'
                        : 'Açılış ' + calendar(v.opens)
                      : 'Boş arsa',
                  ) +
                    line('Yatırım', tl(v.spent)) +
                    line('Toplam faaliyet kârı', signed(v.net)) +
                    action('cove:' + i, 'Kıyı Mimarı', 'Construction', 'secondary'),
                ),
          )
          .join('') +
        developments(q) +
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
        action('open:planner', '14 günlük satış planı', 'CalendarDays') +
        section(
          s.owned.length ? 'Bodrum doluluğu ve grup kârı' : '7 günlük görünüm',
          calendar(s.day, { year: 'numeric' }),
        ) +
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
        action(
          'autoGuest',
          'Misafir hikâyeleri · ' + (s.season?.autoGuest ? 'Müdür yanıtlasın' : 'Bana bırak'),
          'BookOpen',
          'secondary',
        ) +
        p(
          'Devredilen günlerde yanıtsız kalan hikâyeler ilerler. Nakit modunda müdür ikinci, diğer modlarda ilk seçeneği uygular. Kira süreleri işlemeye devam eder.',
        ) +
        section('Karar önceliği') +
        '<div class="options">' +
        ['Denge', 'Nakit', 'Memnuniyet']
          .map((v, i) => btn('mode:' + i, v, gmMode === i ? 'on' : ''))
          .join('') +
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
            action(
              'delegate:' + i,
              i + ' gün ilerle',
              'FastForward',
              'primary',
              s.day < 4 || s.cash < 100000,
            ),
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
        (gmReport.notices.length ? box(section('Devir süresince') + gmReport.notices.map(p).join('')) : '') +
        trend() +
        action('dismiss', 'Otele dön', 'Hotel')
      )
    case 'chain':
      return hotels.gallery(s, tab)
    case 'property':
      return hotels.sitePanel(s, propertyId, id)
    case 'news':
      return (
        action('open:press', 'Kıyı Postası', 'NotebookText', 'secondary') +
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
        summary(q, E.current(s) < 0 ? null : E.branchQuote(s, E.current(s))) +
        (G.pending(s)
          ? action(
              'open:gala',
              s.day >= G.pending(s).start + 2
                ? 'Son gece · Kapanışta ekip devralır'
                : 'Davet · Son gece ' + calendar(G.pending(s).start + 2),
              'Music',
              'secondary',
            )
          : '') +
        (s.night?.job
          ? action(
              'night:book',
              N.cast[s.night.job.id].project +
                ' · ' +
                (s.night.job.due > s.day ? 'Yarın' : payment ? 'Hazır' : 'Hedef eksik'),
              'KeyRound',
              'secondary',
            )
          : '') +
        (!s.decision ? decision() : '') +
        box(
          line('Mevcut kasa', cash(s.cash)) +
            line('Kapanış hareketi', signed(q.flow)) +
            (payment ? line('Gece ortaklığı', signed(payment)) : '') +
            (closing ? line('Davet · avans sonrası', signed(closing)) : '') +
            line(
              'Beklenen kasa',
              cash(s.cash + q.flow + closing + payment),
              positive(s.cash + q.flow + closing + payment),
            ),
        ) +
        alerts(q) +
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
        summary(report.q, report.site) +
        (report.q.visits.count?box('<h3>Kıyı programı</h3>'+line('Özel servis geliri',tl(report.q.visits.fee))+line('Servis maliyeti',tl(report.q.visits.cost))+line('Net katkı',signed(report.q.visits.net))):'')+
        (report.q.deal || report.q.collection ? box(
          '<h3>Acente mutabakatı</h3>'+
          line('Gece geliri',tl(report.q.deal))+
          line('Avans mahsubu',tl(report.q.offset))+
          line('Vadeye aktarılan',tl(report.q.deferred))+
          line('Önceki alacak tahsilatı',tl(report.q.collection))+
          line('Bugünkü nakit girişi',tl(report.q.deal-report.q.offset-report.q.deferred+report.q.collection))
        ):'') +
        (report.q.reef
          ? box(
              line('Resif Kulübü', signed(report.q.reef)) +
                (report.reef ? p(Rf.zones[report.reef.zone].reply) : ''),
            )
          : '') +
        (report.night
          ? box(
              section(
                N.cast[report.night.id].project,
                report.night.paid ? signed(report.night.paid) : 'Ödeme yok',
              ) +
                p('“' + N.cast[report.night.id][report.night.paid ? 'yes' : 'no'] + '”') +
                (report.night.fresh
                  ? p(
                      'Altın anahtar kazandın · ' +
                        N.gold(s) +
                        ' / 6' +
                        (N.gold(s) === 3
                          ? ' · 501 açıldı'
                          : N.gold(s) === 6
                            ? ' · Doğrudan satış +5 puan'
                            : ''),
                    )
                  : '') +
                action('night:book', 'Misafir defteri', 'KeyRound', 'secondary'),
            )
          : '') +
        (report.gala
          ? action('open:archive', 'Ekip daveti tamamladı · ' + signed(report.gala.net), 'Music')
          : '') +
        (report.yearly != null ? box(line('Yıllık faaliyet sonucu', signed(report.yearly))) : '') +
        box(
          line('Günlük nakit değişimi', signed(report.flow), positive(report.flow)) +
            line('Yeni bakiye', cash(s.cash)) +
            line(s.owned.length ? 'Marea Bodrum puanı' : 'Misafir puanı', num(report.rating, 2) + ' / 10') +
            p('“' + report.review + '”'),
        ) +
        box(
          line('Kıyı Ligi', '+' + report.season.pts + ' puan') +
            report.season.news.map(p).join('') +
            action('open:season', 'Sezona bak', 'Award', 'secondary'),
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
    case 'exclusive': {
      const result = E.invitation(s, id)
      const prop = E.current(s)
      return (
        section('İmza süiti', prop === -1 ? 'Marea Bodrum' : E.properties[prop].name) +
        box(
          result.done
            ? p('Bugünün misafirini ağırladın. Yeni talepler yarın açılacak.')
            : !result.count
              ? p('Bugün süit talebi yok.')
              : p(
                  'Balayı çifti deniz manzaralı süite geçmek istiyor. Odayı ek ücretle verebilir veya sürpriz bir ikram yapabilirsin.',
                ) +
                result.choices
                  .map(
                    ([label, cash, bonus], i) =>
                      action(
                        'host:exclusive:' + i,
                        label + ' · ' + signed(cash),
                        i ? 'Heart' : 'Gem',
                        i ? 'secondary' : 'primary',
                        cash < 0 && s.cash + cash < 0,
                      ) + p('Misafir puanı +' + num(bonus, 3)),
                  )
                  .join(''),
        ) +
        action('go:12', 'Balkona yürü', 'Sunset', 'secondary') +
        action('lift', 'Lobiye in', 'Layers', 'secondary')
      )
    }
    case 'spa':
    case 'salon': {
      const { count, choices, done } = E.invitation(s, id)
      const name = E.current(s) < 0 ? 'Marea Bodrum' : E.properties[E.current(s)].name
      return (
        section(name, 'Gün ' + s.day) +
        box(
          done
            ? p('Bugünkü etkinliği tamamladın. Yarın yeni misafirler gelecek.')
            : count < 1
              ? p('Bugün etkinlik için yeterli talep yok.')
              : p(
                  id === 'spa'
                    ? count +
                        ' misafir hamam için rezervasyon istedi. Özel seans açabilir veya konaklamaya dahil edebilirsin.'
                    : count + ' misafir salonda vakit geçirmek istiyor. Bugünkü programı sen belirle.',
                ) +
                choices
                  .map(
                    ([title, cost, bonus], i) =>
                      action(
                        'host:' + id + ':' + i,
                        title + ' · ' + signed(cost),
                        i ? 'Heart' : 'Star',
                        i ? 'secondary' : 'primary',
                        cost < 0 && s.cash + cost < 0,
                      ) + p('Misafir puanı +' + num(bonus, 3)),
                  )
                  .join(''),
        ) +
        action('dismiss', 'Gezintiye dön', 'Footprints', 'secondary')
      )
    }
    case 'spots':
      return planPanel()
    case 'guide':
      return (
        pic(3, 'Marea’ya hoş geldin', 'YÖNETİCİ EL KİTABI') +
        [
          'Sezon menüsünde haftanın lig hedefine bak. Yüz yüze görüşüp üç gün içinde 5 yakınlık kazan. Her 4 günde bir grup için kapalı zarf teklifi verebilirsin.',
          '14 günlük takvimde gece seçip fiyatı ayarla. Kâr ve lig puanı arasındaki farkı izle. Yıldızlarını marka yeteneklerine yatır.',
          'Zincir menüsünde bağımsız tesisleri 28 gece kiralayabilir veya plan çizerek yenileyebilirsin. İki tapulu şubeye ulaştığında isim hakkı anlaşmalarını kontrol et.',
          'Lobide misafirin isteğine cevap ver. Sol üstteki bayraktan hedefleri takip et.',
          'Fiyatlar ekranında rakiplerle karşılaştır. Doluluk, ciro ve personel ihtiyacını birlikte izle.',
          'Kontrat masasında garantili gece sat. Acente avansı nakit sağlar, toplam gelirini ikiye katlamaz.',
          'Günü bitir ile hesabı kapat veya sol alttan zamanı başlat. Saat 23.00’te kapanış açılır. Menü açıkken saat durur.',
          'Yaz kârını bakıma, eğitime ve yeni otellere yatır. Kışın fiyatları mevsime uyarla.',
          'Zincir’de tesisi seç ve satın almadan önce 3B ön izlemeyi aç. Devirden sonra Otellerim’den şubeler arasında geçiş yap.',
          '3B Gezinti’de zemine dokunarak, W A S D veya ekran çubuğuyla yürü. Bakmak için sürükle. Kat planında Yürü rotayı izler, Geç doğrudan seçtiğin alana götürür.',
          'Asansörle üst kattaki İmza süitine ve balkona çık. Giriş katında görev kartına dokunarak hedefe yürü. Anahtarı al, ardından günün teslimatını yap. Spa ve okuma salonunda misafirler için etkinlik düzenleyebilirsin.',
        ]
          .map((t, i) => row(String(i + 1).padStart(2, '0'), t, ''))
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
        action('open:destinations', 'Hızlı erişim · 3.0.0 β7', 'Layers', 'secondary') +
        action('open:phone','Pocket CEO','Smartphone') +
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
              (Mobile.mode<0?'Otomatik · ':'')+Mobile.profile.name,
              iconBtn('quality', 'SlidersHorizontal', 'Kaliteyi değiştir'),
            ),
        ) +
        action('large','Telefon yazısı · '+(Mobile.pref('large','0')==='1'?'Büyük':'Standart'),'Accessibility','secondary')+
        action('open:guide', 'Nasıl oynanır?', 'BookOpen', 'secondary') +
        section('Kariyer', s.day + '. gün') +
        (nativeStore?'':'<div class="buttons">'+[1,2,3].map(n=>action('slot:'+n,'Kayıt '+n,'',n===slot?'primary':'secondary',n===slot)).join('')+'</div>') +
        p(
          broken
            ? 'Otomatik kayıt kullanılamıyor. Bu tarayıcıdaki site verilerini kontrol et.'
            : 'Bu cihazın tarayıcısına otomatik kaydedilir. Site verilerini silersen ilerlemen kaybolur.',
        ) +
        action('save', 'Şimdi kaydet', 'Save', 'secondary', broken) +
        action('download', 'Kayıt dosyasını indir', 'Download', 'secondary') +
        action('loadfile', 'Dosyadan geri yükle', 'RotateCcw', 'secondary') +
        action('open:reset', 'Yeni kariyer', 'RotateCcw', 'secondary') +
        p('MAREA · SIGNATURE  1.1   /   Three.js')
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
  visits:'Kıyı programı',outings:'Bodrum deneyimleri',stays:'Konaklama',life:'Marea Life',board:'Yönetim kurulu',phone:'Pocket CEO', partner:'Acente masası',lab:'MAREA AI',away:'Yönetim devri',apps:'Uygulamalar',waiting:'Ara ver',
  destinations: 'MAREA · 3.0.0 β7',
  gala: 'İskele Geceleri',
  badges: 'Rozetler',
  archive: 'Davet arşivi',
  galaIssue: 'Son dakika',
  galaPrice: 'Teklif',
  marina: 'Marina',
  ...deskTitles,
  atelier: 'Mimarlık atölyesi',
  cancelWork: 'Yenileme iptali',
  exclusive: 'Süit yönetimi',
  spa: 'Spa ve hamam',
  salon: 'Okuma salonu',
  site: 'Otel yönetimi',
  priceDesk: 'Oda fiyatları',
  serviceDesk: 'Hizmet standardı',
  local: 'Yerel deneyim',
  works: 'Şube yatırımları',
  siteCash: 'Şube finansı',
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
  close: 'Grup kapanışı',
  report: 'Günlük rapor',
  over: 'Kariyer özeti',
  settings: 'Ayarlar',
  reset: 'Yeni kariyer',
  guide: 'Oyun rehberi',
  spots: 'Kat planı',
}
let propertyId = 0
function show(id = '', preserve = false) {
  Phone.stopForecast()
  if (s.over) id = 'over'
  else if(s.away) id='waiting'
  if (id === 'chain' && panel !== 'chain' && panel !== 'property' && panel !== 'rank' && !preserve) {
    hotels.init('reset')
    tab = panel === 'site' ? 1 : 0
  }
  const pkScroll = preserve ? document.querySelector('.pkMain')?.scrollTop || 0 : 0
  const scroll = preserve ? $('body')?.scrollTop || 0 : 0
  panel = id
  if (id === 'news') s.seen = s.day
  $('overlay').hidden = !id
  $('panel').className = ['close', 'report', 'reset', 'loan', 'over', 'property'].includes(id) ? 'center' : ''
  if(Phone.isPhone(id)) $('panel').className='pocket'
  if (id === 'destinations') $('panel').className = 'destinations'
  if (id === 'atelier') $('panel').className = 'desk'
  if (Object.hasOwn(deskTitles, id)) {
    if (!preserve) office.reset(id)
    $('panel').className = 'desk desk-' + id
  }
  if (id === 'chain') $('panel').className = 'portfolio'
  if (id) {
    world?.stop()
    $('panel').innerHTML =
      `<div class="panelhead"><h1 id="panel-title">${titles[id]}</h1>${id === 'over'||id==='waiting' ? '' : iconBtn('dismiss', 'X', 'Kapat')}</div><div id="body">${content(id)}</div>`
    $('body').scrollTop = scroll
    if(id==='lab') Phone.loadForecast(s,pkScroll)
    else if(pkScroll && Phone.isPhone(id)) document.querySelector('.pkMain').scrollTop=pkScroll
  }
  draw()
}
function enter(i = 0, inspect = -1) {
  if (!world) {
    try {
      world = createWorld($('world'), { quality, moveButton, toast })
    } catch (error) {
      console.error(error)
      toast('3B gezinti için WebGL 2 destekli tarayıcı gerekiyor.')
      return
    }
  }
  $('welcome').hidden = true
  preview = inspect
  walk = true
  clean = false
  map.setActive(false)
  world.resize()
  world.spot(i)
  show()
}
function stopWalk() {
  preview = -1
  world?.stop()
  clean = false
  walk = false
  map.setActive(true)
}
function changeSite(id, acquired = false) {
  if (id !== -1 && !s.owned.includes(id)) return
  stopWalk()
  s.selected = id
  speed = 0
  map.reset()
  save()
  show()
  clearTimeout(acquisition)
  const layer = $('welcome')
  layer.hidden = !acquired
  if (acquired) {
    layer.innerHTML = hotels.welcome(id, !!s.portfolio[id].until)
    acquisition = setTimeout(() => (layer.hidden = true), 2450)
  }
}
function leave() {
  if (preview >= 0) {
    stopWalk()
    show('property')
    return
  }
  if (world) world.stop()
  walk = false
  clean = false
  map.setActive(true)
  show()
}
function alerts(q) {
  const arr = []
  if (s.work && s.day >= s.work.due)
    arr.push(action('design:' + s.work.id, 'Yenileme bitti · Teslim al', 'KeyRound', 'secondary'))
  if (!S.story(s).done)
    arr.push(action('open:diary', S.story(s).name + ' · Misafir notu', 'BookOpen', 'secondary'))
  if (!S.tender(s).result && S.tender(s).days === 1)
    arr.push(action('open:auction', 'İhalenin son günü', 'Handshake', 'secondary'))
  for (const c of s.contracts)
    if (c.minRating && c.left === 1 && c.start <= s.day)
      arr.push(
        box(
          line(
            c.agent + ' · Son gece',
            num(q.satisfaction, 2) + ' / ' + num(c.minRating),
            q.satisfaction >= c.minRating ? 'green' : 'bad',
          ) +
            p('Hedefin altında kalırsan ' + tl(Math.round(c.amount * 0.12)) + ' kesilir.') +
            action('open:team', 'Ekibi düzenle', 'Users', 'secondary'),
        ),
      )
  for (const id of s.owned)
    if (s.portfolio?.[id]?.until === s.day)
      arr.push(
        box(
          p(E.properties[id].name + ' bu gece sahibine dönecek.') +
            action(
              'convert:' + id,
              'Satın al · ' + tl(S.leaseTerms(id).buyout),
              'KeyRound',
              'secondary',
              s.cash < S.leaseTerms(id).buyout,
            ),
        ),
      )
  return arr.join('')
}
function finish() {
  if (walk) stopWalk()
  const site = E.current(s) < 0 ? null : E.branchQuote(s, E.current(s))
  report = E.advance(s)
  report.site = site
  speed = 0
  save()
  chime(true)
  show('report')
}
function launchGala(replay) {
  speed = 0
  if (walk) stopWalk()
  save()
  show()
  seaFrame = playGala(
    s,
    {
      save,
      reduce,
      ac: muted ? null : ac,
      leave() {
        seaFrame = null
        show(replay ? 'archive' : 'gala')
      },
    },
    replay,
  )
}
function resumeAway() {
  if(!s.away || broken)return
  const next=Away.settle(s,Date.now())
  try {journal.write(next)} catch {toast('Kayıt değişti. Oyunu yeniden aç.');return}
  s=next
  show('away')
}
function command(value) {
  if(!value || (s.away && value!=='resumeAway'))return
  const [a, b, c] = value.split(':'),
    i = Number(b),
    j = Number(c)
  if (seaFrame || (s.over && a !== 'reset')) return
  if ($('liftDoors')) return
  if (a === 'lift' || (walk && a === 'interact' && world.nearest().act === 'lift')) {
    if (!walk || $('liftDoors')) return
    const up = !world.upstairs()
    const go = () => {
      if (walk) {
        world.spot(up ? 10 : 1)
        show()
        chime()
      }
    }
    if (reduce) {
      go()
      return
    }
    world.stop()
    const doors = document.createElement('div')
    doors.id = 'liftDoors'
    doors.innerHTML = '<div></div><div></div><b>' + (up ? '01  /  İMZA SÜİTİ' : '00  /  LOBİ') + '</b>'
    $('app').append(doors)
    setTimeout(go, 360)
    setTimeout(() => doors.remove(), 1040)
    return
  }
  if (preview >= 0 && a === 'interact') {
    show('spots')
    return
  }
  if (
    preview >= 0 &&
    !['leave', 'spot', 'open', 'clean', 'center', 'dismiss', 'go', 'halt', 'sound'].includes(a)
  )
    return
  if (preview >= 0 && a === 'open' && b !== 'spots') return
  let msg = '',
    next = panel,
    stay = true
  switch (a) {
    case 'bookVisit':
    case 'reserveTrip':
    case 'checkin':
    case 'personal':
    case 'incorporate':
    case 'treat':
    case 'cleanRoom':
    case 'stopSale': {
      const draft=JSON.parse(JSON.stringify(s))
      const ok=a==='bookVisit'?Visits.reserve(draft,i,j):a==='reserveTrip'?Outings.reserve(draft,i,E):a==='checkin'?Stay.checkIn(draft,i,E):a==='personal'?Life.trade(draft,i,E):
        a==='incorporate'?Life.incorporate(draft,E):a==='stopSale'?toggle(draft):
        Stay.service(draft,i,a==='cleanRoom',E)
      if(!ok||broken)return toast('İşlem yapılamadı. Bakiyeyi ve kayıt durumunu kontrol et.')
      const before=s
      s=draft
      if(!save()){s=before;return}
      chime(true)
      show(panel,a!=='checkin')
      return
    }
    case 'reef': {
      speed = 0
      if (walk) stopWalk()
      save()
      show()
      seaFrame = club(s, {
        save,
        reduce,
        chime,
        zone: b === undefined ? undefined : i,
        leave() {
          seaFrame = null
          show()
        },
      })
      return
    }
    case 'dinner': {
      speed = 0
      if (walk) stopWalk()
      show()
      seaFrame = restaurant(s, {
        save,
        chime,
        reduce,
        leave() {
          seaFrame = null
          show('apps')
        },
      })
      return
    }
    case 'duty': {
      speed = 0
      if (walk) stopWalk()
      show()
      seaFrame = duty(s, {
        lot: i,
        save,
        chime,
        reduce,
        leave(next) {
          seaFrame = null
          if (next) command(next)
          else show('apps')
        },
      })
      return
    }
    case 'practice': {
      speed=0
      if(walk) stopWalk()
      show()
      seaFrame=builder(practice(),0,{
        urban:0,practice:true,save:()=>true,reduce,chime,
        unavailable:()=>toast('Resepsiyon provası için WebGL 2 gerekli.'),
        leave(){seaFrame=null;show('apps')}
      })
      return
    }
    case 'cityWalk':
    case 'residence':
    case 'visitFloor':
    case 'mainHotel':
    case 'roomVisit':
    case 'foyer':
    case 'cove': {
      speed = 0
      if (walk) stopWalk()
      save()
      show()
      if(a==='cityWalk'&&(![0,1,2].includes(i)||!s.city?.plots[i]?.paid||!lotQuote(s,i,E.market(s)).rooms))return show('board')
      if(a==='residence'&&!s.personal?.items[1])return show('life')
      const foyer = a === 'foyer'
      const bays = Cove.lots
        .map((_, slot) => slot)
        .filter((slot) => Cove.get(s, slot).draft.cells.includes(1))
      const start = bays.find((slot) => Cove.opened(s, slot)) ?? bays[0] ?? 0
      seaFrame = builder(s, foyer || a==='visitFloor' ? start : i, {
        foyer,
        mainHotel:a==='mainHotel'||a==='visitFloor',
        urban:a==='cityWalk'?i:undefined,
        fromCar:c==='park',
        venue:a==='visitFloor'?i:undefined,
        residence:a==='residence',
        targetRoom:a==='mainHotel'?b:undefined,
        unavailable:()=>toast('3B odalar için WebGL 2 gerekli.'),
        room: a === 'roomVisit' ? c : undefined,
        save,
        reduce,
        chime,
        leave(next) {
          seaFrame = null
          if(next?.startsWith('parkCity:'))return command(next)
          if (next === 'night' || next === 'dinner' || next?.startsWith('reef:') || next?.startsWith('duty:')) command(next)
          else show(next)
        },
      })
      return
    }
    case 'night': {
      if (E.current(s) !== -1) changeSite(-1)
      speed = 0
      if (walk) stopWalk()
      save()
      show()
      seaFrame = reception(s, {
        chime,
        save,
        reduce,
        book: b === 'book',
        leave(link) {
          seaFrame = null
          if (link === 'wall') {
            enter(501)
            return
          }
          show(link)
        },
      })
      return
    }
    case 'quoteGala':
      priceIdx = i
      show('galaPrice')
      return
    case 'offerGala': {
      const ok = G.bid(s, i, E)
      save()
      show('gala')
      chime(ok)
      return
    }
    case 'gSet':
      G.plan(s, i, j)
      save()
      show('gala', true)
      return
    case 'perform':
      if (!G.pending(s)) return
      if (G.pending(s).choice < 0) {
        show('galaIssue')
        return
      }
      launchGala()
      return
    case 'resolve':
      if (G.choose(s, i)) launchGala()
      return
    case 'replay':
      if (G.record(s).history[i]) launchGala(G.record(s).history[i])
      return
    case 'parkCity':
    case 'city': {
      speed = 0
      if (walk) stopWalk()
      save()
      show()
      try {
        seaFrame = drive(s, {
          chime,
          save,
          parked:a==='parkCity'?i+5:0,
          dest: a==='city'&&[1, 5, 6, 7, 8].includes(i) ? i : 0,
          ac: muted ? null : ac,
          leave(link) {
            seaFrame = null
            if(link?.startsWith('cityWalk:'))return command(link)
            show(link || (c === 'gala' ? 'gala' : ''))
          },
        })
      } catch (e) {
        console.error(e)
        show()
        toast('Şehir için WebGL 2 desteği gerekiyor.')
      }
      return
    }
    case 'launch': {
      const r = createRun(s, i, E.quote(s))
      if (!r || seaFrame) return
      speed = 0
      if (walk) stopWalk()
      save()
      show()
      try {
        seaFrame = sail(s, r, {
          link: c,
          chime,
          save,
          reduce,
          ac: muted ? null : ac,
          leave() {
            seaFrame = null
            show(c === 'gala' ? 'gala' : 'marina')
          },
        })
      } catch {
        show('marina')
        toast('Tekne turu için WebGL 2 desteği gerekiyor.')
      }
      return
    }
    case 'refit':
      if (refit(s, i, E.book)) {
        msg = 'Teknen yenilendi.'
        chime(true)
      }
      break
    case 'design':
      architect.init(s, i)
      show('atelier')
      return
    case 'material':
      architect.select(i)
      show('atelier', true)
      return
    case 'plot':
      msg = architect.paint(s, i)
      if (msg) toast(msg)
      show('atelier', true)
      return
    case 'construct':
      if (!architect.submit(s)) return
      msg = 'Yenileme başladı.'
      stay = false
      break
    case 'handover':
      if (!A.handover(s)) return
      E.reward(s)
      chime(true)
      changeSite(s.selected, true)
      return
    case 'abandon':
      if (!A.abandon(s)) return
      next = 'season'
      stay = false
      break
    case 'visit': {
      const h = S.story(s)
      if (h.done) return
      if (E.current(s) !== -1) changeSite(-1)
      enter(h.spot)
      return
    }
    case 'answer':
      if (!S.answer(s, i, meeting())) return
      msg = 'Yanıt kaydedildi · ' + S.affinity(s) + ' yakınlık'
      chime()
      break
    case 'net':
    case 'date':
    case 'deposit':
      office.select(a, i)
      break
    case 'schedule':
      if (!office.plan(s, i)) return
      msg = 'Gece tarifesi kaydedildi.'
      break
    case 'bid':
      if (!office.submit(s)) return
      chime(true)
      stay = false
      break
    case 'license':
      if (!S.license(s, i)) return
      msg = 'İsim hakkı anlaşması yürürlükte.'
      chime(true)
      break
    case 'learn':
      if (!S.learn(s, i)) return
      msg = 'Yetenek gelişti.'
      chime(true)
      break
    case 'autoGuest':
      S.start(s).autoGuest = !s.season.autoGuest
      break
    case 'lease':
      if (S.lease(s, i)) {
        chime(true)
        changeSite(i, true)
      }
      return
    case 'convert':
      if (!S.convert(s, i)) return
      msg = 'Tapuyu aldın.'
      chime(true)
      break
    case 'switch':
      changeSite(i)
      return
    case 'portfolio':
      tab = s.owned.length ? 1 : 0
      hotels.init('reset')
      show('chain', true)
      $('body').scrollTop = 0
      return
    case 'inspect':
      enter(0, i)
      return
    case 'filter':
      hotels.init(b, j)
      stay = false
      break
    case 'manage':
      msg = E.manage(s, E.current(s), b, j)
      if (!msg && b === 'project') {
        chime(true)
        msg = 'Yatırım tesise eklendi.'
      }
      break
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
    case 'go':
      if (panel) show()
      world.navigate(i)
      return
    case 'halt':
      world.stop()
      world.renderPlan()
      return
    case 'host':
      if (!walk || world.nearest().act !== b || !E.host(s, b, j)) return
      chime(true)
      msg = 'Misafir talebi karşılandı · ' + signed(s.ledger.at(-1)[1])
      next = ''
      break
    case 'spot':
      world.spot(i)
      show()
      return
    case 'interact': {
      const n = world.nearest()
      if (n.act === 'key' && s.found !== s.day) {
        s.found = s.day
        E.book(s, 'Kayıp anahtar', 15500)
        E.reviewBonus(s, 0.04)
        msg = 'Anahtarı teslim ettin · +15.500 ₺'
        chime(true)
      } else if (n.act === 'pickup') {
        s.picked = s.day
        msg = 'Teslim aldın. Oku takip ederek misafire ulaştır.'
        chime()
      } else if (n.act === 'deliver' && s.served !== s.day && s.picked === s.day) {
        s.served = s.day
        E.book(s, world.order()[0], 9100)
        E.reviewBonus(s, 0.075)
        msg = 'Sipariş teslim edildi · +9.100 ₺'
        chime(true)
      } else {
        const localAct = { rates: 'priceDesk', lobby: 'site', pool: 'works', food: 'local', deal: 'siteCash' }
        show(E.current(s) >= 0 ? localAct[n.act] || n.act : n.act)
        return
      }
      break
    }
    case 'speed':
      speed = i
      draw()
      return
    case 'finish':
      if(Away.busy(s)){toast('Önce aktif vardiyayı tamamla.');return}
      finish()
      return
    case 'sound':
      muted = !muted
      if (!muted) audio()
      else if (ac) ac.suspend()
      break
    case 'option':
      Phone.option(b,j)
      show(panel,true)
      return
    case 'commitRate':
      if(Phone.commit(s)) {save();chime();toast('Satış takvimi güncellendi.');show('lab')}
      return
    case 'counterOffer':
      Phone.chooseCounter(s,i)
      show('partner')
      return
    case 'acceptMandate': {
      if(broken)return toast('Kayıt durumunu kontrol et.')
      const draft=JSON.parse(JSON.stringify(s))
      if(!Phone.sign(draft))return toast('Teklif koşulları değişti.')
      E.reward(draft)
      const original=s
      s=draft
      if(!save()){s=original;return}
      chime(true)
      show('partner')
    }
      return
    case 'armAway':
      if(broken || !Away.arm(s,Phone.mandate(),Date.now())) {toast('Kayıt, saat veya vardiya durumunu kontrol et.');return}
      if(!save()){delete s.away;return}
      speed=0
      if(walk)stopWalk()
      show('waiting')
      return
    case 'resumeAway':
      resumeAway()
      return
    case 'slot':
      if(nativeStore || ![1,2,3].includes(i))return
      if(!broken && !save())return
      if(Mobile.remember('slot',i)) location.reload()
      return
    case 'sprint':
      sprint=!sprint
      world.run(sprint)
      $('runMode').textContent=sprint?'Yürü':'Koş'
      $('runMode').setAttribute('aria-pressed',String(sprint))
      return
    case 'large':
      Mobile.remember('large', Mobile.pref('large','0')==='1'?0:1)
      applySize()
      break
    case 'quality':
      Mobile.select(Mobile.mode===3?-1:Mobile.mode+1)
      quality=Mobile.profile.fps===60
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
      if(Away.busy(s)){toast('Önce aktif vardiyayı tamamla.');return}
      gmReport = E.delegate(s, i, gmMode)
      if (gmReport) {
        if (walk) stopWalk()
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
        delete imported.away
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
      if(globalThis.MareaAndroid){globalThis.MareaAndroid.backup(JSON.stringify(s));return}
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
      if(b==='pool'&&!j&&s.stays?.some(a=>a.visit?.zone===3))return toast('Havuzda rezervasyon var. Yarın kapatabilirsin.')
      s[b] = j
      break
    case 'staff':
      if(j===-1&&s.staff[i]===2&&s.stays?.some(a=>a.visit&&Visits.services[a.visit.zone].team===i))return toast('Bugünkü özel servis için iki çalışan gerekli.')
      if(![0,1,2,3].includes(i)||![1,-1].includes(j)||s.staff[i]+j<1||s.staff[i]+j>25)return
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
          const rewards = E.reward(s)
          if (rewards.length) toast(rewards.join(' / '))
          chime(true)
          changeSite(j, true)
          return
        }
      }
      break
    case 'tab':
      tab = i
      hotels.init('reset')
      stay = false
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
    if (!E.validSave(data) || data.away) throw Error()
    E.quote(data)
    E.mission(data)
    E.offers(data)
    imported = data
    show('import')
  } catch {
    toast('Geçerli bir Marea kayıt dosyası seç.')
  }
})
document.addEventListener('change', e=>{
  if(e.target.id==='pkScrub'){ Phone.scrub(Number(e.target.value)); show('lab',true) }
})
document.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (button && !button.disabled) command(button.dataset.act)
  else if (e.target === $('overlay')) show()
})
document.addEventListener('keydown', (e) => {
  if (seaFrame || e.repeat) return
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
  if (walk && e.code === 'KeyM') command('open:spots')
  if (e.code === 'Space' && !e.target.closest('button')) {
    e.preventDefault()
    command('speed:' + (speed ? 0 : 1))
  }
  if (e.code === 'KeyH') command('clean')
})
window.mareaBack=()=>{
  if(s.away||s.over)return false
  if(seaFrame) {document.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));return true}
  if(panel||walk||clean){command(panel?'dismiss':clean?'clean':'leave');return true}
  save()
  return false
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    save()
    world?.stop()
    ac?.suspend()
  } else {
    if(s.away)resumeAway()
    if(!muted) ac?.resume()
  }
  last = performance.now()
})
window.addEventListener('pagehide', save)
window.addEventListener('blur',()=>{ world?.stop();save() })
window.addEventListener('pageshow',e=>{if(e.persisted && s.away)resumeAway()})
document.addEventListener('freeze',save)
let last = performance.now(),
  saved = last,
  lastHour = -1
function loop(t) {
  requestAnimationFrame(loop)
  if(document.hidden || s.away) {last=t;return}
  const fps=walk||seaFrame ? Mobile.profile.fps : panel ? 8 : 30
  if(t-last < 1000/fps-1) return
  const dt = Math.min(0.25, (t - last) / 1000)
  last = t
  if (seaFrame) {
    seaFrame(dt)
    return
  }
  if (!panel && speed && preview < 0 && !s.over) {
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
  else if(!Phone.isPhone(panel)) map.paint(t, s.minute, rainToday, reduce)
}
show()
if (broken) toast('Yerel kayda erişilemiyor. Ayarları kontrol et.')
if(recovered) {save();toast('Kariyer yerel yedekten kurtarıldı.')}
if(s.away) resumeAway()
else if(!s.over) {
  const route = { '#resepsiyon':'practice','#kiyi':'open:visits','#bodrum':'open:outings','#kesfet':'open:apps','#hayat':'open:life','#holding':'open:board','#konaklama':'open:stays','#gece':'night','#davet':'open:gala','#marina':'open:marina','#sezon':'open:season','#anaotel':'mainHotel', '#sofra': 'dinner', '#vardiya': 'duty', '#gt': 'city', '#lobi': 'foyer', '#resif': 'reef', '#tur':'walk', '#koy':'cove', '#gelir':'open:lab', '#acente':'open:partner','#otel':'dismiss' }[location.hash]
  if(route) command(route)
  else show('phone')
}
window.addEventListener('load', () => $('load').classList.add('ready'))
setTimeout(() => $('load').classList.add('ready'), 3500)
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !globalThis.MareaAndroid) {
  navigator.serviceWorker.register(new URL('offline.js',location.href), { scope: new URL('./',location.href).href, updateViaCache: 'none' }).catch(() => {})
}
requestAnimationFrame(loop)
