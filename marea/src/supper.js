import {active} from './stays.js'
import { schedule, review, visitEvents } from './shift.js'
export const dishes = [
  ['Kekikli levrek', 0, 12, 7600],
  ['Limonlu risotto', 0, 9, 6800],
  ['Izgara hellim', 0, 7, 5200],
  ['Bodrum mandalinası', 1, 5, 4500],
  ['Girit ezmesi', 1, 4, 4200],
  ['Ege enginarı', 1, 6, 4900],
]
export const stations = ['Ocak', 'Soğuk']
export const hires = [
  ['Otel ekibi', 'Standart sürelerle çalışır.', 0],
  ['Ece · Sıcak şefi', 'Her sıcak tabak 3 dk erken hazır.', 2400],
  ['Can · Şef garson', 'Masaya ulaşmak 3 yerine 1 dk.', 3100],
  ['Ada · Sous şef', 'Soğuk tabaklar 2 dk daha hızlı. Tüm tabaklara 3 dk ek tazelik.', 1950],
]
export const snags = [
  [
    'Meltem sertleşti',
    'İskeledeki örtüler havalandı. Servis yolu kapanmadan masaları korumalıyız.',
    'Masaları içeri taşı',
    5,
    'Rüzgâr perdesi kirala',
    2600,
  ],
  [
    'Servis asansörü durdu',
    'Mutfaktan terasa çıkan asansör kat arasında kaldı. İkinci turun tabakları bekliyor.',
    'Bahçe yolundan git',
    4,
    'Yedek servis arabası getir',
    2200,
  ],
  [
    'Son porselen',
    'Bir tepsi devrildi. Son iki masa için temiz servis takımı gerekiyor.',
    'Yıkama sırasını bekle',
    6,
    'Balo salonundan takım al',
    3200,
  ],
  [
    'Yağmur başladı',
    'İlk damlalar terasa düştü. Kalan masaların üstünü kapatmalısın.',
    'Tenteyi elle aç',
    5,
    'Teknik ekibi çağır',
    2700,
  ],
]
const int = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi
export function time(n) {
  return String(19 + Math.floor(n / 60)) + ':' + String(n % 60).padStart(2, '0')
}
export function snapshot(s) {
  // Freeze the manifest at hiring. Later rate, staffing or layout changes cannot reroll a ticket.
  const guests = []
  for (const [lot, b] of (s.bays || []).entries()) {
    if (b.shift?.day !== s.day || !b.live) continue
    const shift = review(schedule(b.live, s.day, lot), b.shift.moves)
    const invited=b.shift.recovery?visitEvents(b,s.day,lot):shift.events
    for (const e of invited) {
      if (!guests.some((g) => g.id === e.g.id) && guests.length < 3)
        guests.push({ id: e.g.id, room: +e.room.no, stars: e.stars })
    }
  }
  for(const a of active(s).reverse()){
    if(guests.length<3&&!guests.some(g=>g.id===a.id))guests.push({id:a.id,room:a.no,stars:a.gift?5:3,main:true})
  }
  for (let n = 0; guests.length < 3; n++) {
    const id = (s.day + 1 + n) % 6
    if (!guests.some((g) => g.id === id)) guests.push({ id, room: 0, stars: 0 })
  }
  return { day: s.day, guests, level: s.level[1], crew: s.staff[2], master: (s.supper?.seals || 0) >= 3 }
}
export function tickets(plan) {
  const d = plan.day - 1,
    base = d % 3,
    cold = 3 + ((d * 5 + 1) % 3)
  const ids = [base, cold, d % 2 ? 3 + ((d + 2) % 3) : (base + 1 + (Math.floor(d / 3) % 2)) % 3]
  if (ids[1] === ids[2]) ids[2] = 3 + ((ids[2] - 2) % 3)
  if (d % 3 === 1) ids.reverse()
  return plan.guests.map((g, i) => {
    const dish = ids[i],
      [name, station, work, price] = dishes[dish]
    const limit = station === 0 ? work + 4 + (i === 2 ? 8 : 0) : work + 5 + (i === 2 ? 6 : 0)
    return { ...g, dish, name, station, work, price, due: limit + ((d + i) % 3) }
  })
}
export const incident = (plan) => snags[(plan.day - 1) % snags.length]
export function cookTime(q, r) {
  return Math.max(2, q.work - r.level - (r.hire === 1 && !q.station ? 3 : r.hire === 3 && q.station ? 2 : 0))
}
export function forecast(r, q) {
  const start = Math.max(r.minute, r.free[q.station])
  const ready = start + cookTime(q, r)
  const pickup = Math.max(r.minute, q.ready ?? ready)
  const at = pickup + r.travel
  const age = pickup - (q.ready ?? ready)
  const fresh = age <= r.hold,
    punctual = at <= q.due
  const stars = 1 + 2 * Number(fresh) + 2 * Number(punctual)
  return { start, ready, at, age, fresh, punctual, stars }
}
// Three garnish positions on the rim, stored in units of five degrees.
export const target = (n) => [11, 37, 59][n]
export function hit(n, pos) {
  const d = Math.abs(target(n) - pos)
  return Math.min(d, 72 - d) <= 4
}
export function eligible(r) {
  if (r.step !== 'cook' || r.dots.length === 3) return -1
  if (r.signature >= 0) return r.orders[r.signature].served ? -1 : r.signature
  return r.orders.findIndex((q) => q.ready && !q.served)
}
// 0–3 hire, 4–6 fire, 7–9 serve, 10–11 disruption, 12+ garnish on an open ticket.

export function run(plan, moves = []) {
  if (!Array.isArray(moves) || moves.length > 11) return
  const r = {
    step: 'hire',
    orders: tickets(plan),
    signature: -1,
    dots: [],
    garnish: 0,
    minute: 0,
    level: plan.level,
    free: [0, 0],
    hold: 4 + (plan.crew >= 7 ? 1 : 0),
    travel: 3,
    deliveries: [],
    cost: 0,
    revenue: 0,
    stars: 0,
  }
  for (const m of moves) {
    if (!int(m, 0, 227) || r.step === 'done') return
    if (m >= 12) {
      const j = Math.floor((m - 12) / 72),
        pos = (m - 12) % 72
      if (eligible(r) !== j) return
      r.signature = j
      if (hit(r.dots.length, pos)) r.garnish += 900
      r.dots.push(pos)
      continue
    }
    if (r.step === 'hire') {
      if (m > 3) return
      r.hire = m
      r.cost = hires[m][2]
      if (m === 2) r.travel = 1
      if (m === 3) r.hold += 3
      r.step = 'cook'
    } else if (r.step === 'snag') {
      if (m < 10) return
      const event = incident(plan)
      if (m === 10) r.minute += event[3]
      else r.cost += event[5]
      r.step = 'cook'
    } else {
      if (m < 4 || m > 9) return
      const q = r.orders[(m - 4) % 3]
      if (q.served) return
      const f = forecast(r, q)
      if (m <= 6) {
        if (q.ready !== undefined) return
        q.start = f.start
        q.ready = f.ready
        r.free[q.station] = q.ready
      } else {
        if (q.ready === undefined) return
        r.minute = f.at
        const tips = f.stars * 650 + (q.stars === 5 ? 800 : 0)
        q.served = { ...f, ready: q.ready, start: q.start, tips }
        r.deliveries.push(q)
        r.stars += f.stars
        r.revenue += q.price + tips
        r.step = r.deliveries.length === 1 ? 'snag' : r.deliveries.length === 3 ? 'done' : 'cook'
      }
    }
  }
  r.perfect = r.stars === 15
  r.bonus = (r.perfect ? 4800 : 0) + (plan.master ? 2500 : 0)
  r.net = r.revenue + r.bonus + r.garnish - r.cost
  r.rating = r.perfect ? 0.05 : r.stars >= 11 ? 0.02 : 0
  return r
}
export function validSupper(s) {
  const a = s.supper
  if (a === undefined) return true
  const p = a?.plan
  if (
    !p ||
    !int(p.day, 1, s.day) ||
    !int(p.crew, 1, 25) ||
    !int(p.level, 0, 3) ||
    !Array.isArray(p.guests) ||
    p.guests.length !== 3 ||
    !p.guests.every(
      (g) =>
        g &&
        int(g.id, 0, 5) &&
        ((g.room === 0 && g.stars === 0) || (int(g.room, 101, 913) && [1, 3, 5].includes(g.stars))),
    ) ||
    new Set(p.guests.map((g) => g.id)).size !== 3 ||
    !Array.isArray(a.moves) ||
    !a.moves.length
  )
    return false
  const r = run(p, a.moves)
  if (
    !r ||
    !int(a.seals, +r.perfect, p.day - 1 + Number(r.perfect)) ||
    p.master !== a.seals - Number(r.perfect) >= 3
  )
    return false
  return true
}
export function evening(s) {
  if (s.supper?.plan.day === s.day) return s.supper
  return { plan: snapshot(s), moves: [], seals: s.supper?.seals || 0 }
}
export function play(s, m, E) {
  if (s.over || !validSupper(s)) return false
  const a = evening(s),
    moves = [...a.moves, m],
    r = run(a.plan, moves)
  if (!r) return false
  s.supper = { ...a, moves, seals: a.seals + Number(r.perfect) }
  if (r.step === 'done') {
    E.book(s, 'Gün batımı sofrası · Net servis geliri', r.net)
    s.rating = E.clamp(s.rating + r.rating, 4, 10)
    E.note(
      s,
      'Teras · ' +
        r.stars +
        '/15 yıldız · ' +
        E.money(r.net) +
        (s.supper.seals === 3 && r.perfect ? ' · Altın menü açıldı.' : ''),
    )
  }
  return true
}
