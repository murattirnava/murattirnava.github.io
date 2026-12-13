import { vessel } from './district.js'
// Horizontal coordinates in metres, +X east, -Z north. All physics use simulation time.
export const isles = [
  [59, 46, 27, 15],
  [-69, 8, 36, 22],
  [4, -97, 32, 13],
  [-125, 134, 39, 17],
  [139, -99, 36, 34],
  [202, 77, 33, 26],
  [-205, -55, 39, 28],
  [42, 202, 57, 32],
  [-35, 141, 16, 6],
  [-85, -155, 23, 18],
]
export const port = [0, 96, 'Marea iskelesi']
const east = [
  [0, 30, 'Kristal geçit'],
  [44, -16, 'Mercan sığlığı'],
  [108, 5, 'Çam burnu'],
  [118, 68, 'İncir koyu'],
  [67, 105, 'Yelkenli açıkları'],
]
const west = [
  [-19, 40, 'Akıntı burnu'],
  [-12, -30, 'Kaptan boğazı'],
  [-69, -65, 'Gün batımı'],
  [-137, -28, 'Fener adası'],
  [-137, 47, 'Yel değirmeni'],
  [-73, 91, 'Saklı plaj'],
]
export const routes = [
  {
    name: 'Turkuaz koy',
    hour: '11.00',
    desc: 'Sakin deniz · İlk dümen dersi',
    path: [...east, port],
    extra: [72, -61, 'Yunus resifi'],
    pay: 2100,
  },
  {
    name: 'Fener rotası',
    hour: '18.45',
    desc: 'Gün batımı · Yandan akıntı',
    path: [...west, port],
    extra: [-19, -68, 'Yunus resifi'],
    pay: 2850,
  },
  {
    name: 'Yakamoz',
    hour: '22.00',
    desc: 'Gece seyri · İki adanın çevresi',
    path: [...east.slice(0, 2), [1, -47, 'Ay ışığı'], ...west.slice(2), port],
    extra: [88, -55, 'Yunus resifi'],
    pay: 3900,
  },
]
export const limits = (v, a, b) => Math.max(a, Math.min(b, v))
export const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export const target = (r) => r.path[r.next]
export const bearing = (r) => angle(Math.atan2(target(r)[0] - r.x, r.z - target(r)[1]) - r.yaw)
export const distance = (r) => Math.hypot(target(r)[0] - r.x, target(r)[1] - r.z)
export function chart(s) {
  return s.sea || { day: 0, trips: 0, net: 0, stamps: [0, 0, 0], best: [0, 0, 0], mods: [0, 0, 0], photos: 0 }
}
export const upgrades = [
  ['Tik güverte', 'Armchair', 72000, 'İki yeni koltuk. Aktif yatın kapasitesi iki kişi artar.'],
  ['Çift motor', 'FastForward', 94000, 'Sürat modunda 18 yerine 23 m/sn.'],
  ['Panoramik kamera', 'Camera', 68000, 'Başarılı yunus fotoğrafı başına 8.000 ₺ ek gelir.'],
]
export function refit(s, i, book) {
  const log = chart(s),
    price = upgrades[i]?.[2]
  if (!price || s.over || s.cash < price || log.mods[i]) return false
  log.mods[i] = 1
  s.sea = log
  book(s, 'Yat · ' + upgrades[i][0], -price)
  return true
}
export function validSea(s) {
  const l = s.sea
  if (l === undefined) return true
  const good = (v) => Number.isSafeInteger(v) && v >= 0
  const triple = (a) => Array.isArray(a) && a.length === 3 && a.every(good)
  return (
    !!l &&
    good(l.day) &&
    l.day <= s.day &&
    good(l.net) &&
    good(l.trips) &&
    l.trips <= l.day &&
    good(l.photos) &&
    l.photos <= l.trips &&
    triple(l.stamps) &&
    l.stamps.reduce((a, b) => a + b, 0) === l.trips &&
    triple(l.best) &&
    triple(l.mods) &&
    l.mods.every((x) => x <= 1)
  )
}
export function unlocked(s, i) {
  const l = chart(s)
  return [0, 1].includes(i) || (i === 2 && l.stamps[0] > 0 && l.stamps[1] > 0)
}
export function createRun(s, i, q) {
  if (!unlocked(s, i) || s.over) return
  const l = chart(s)
  const yacht = vessel(s)
  const seats = yacht.capacity + 2 * l.mods[0]
  const guests = Math.min(seats, Math.ceil(q.count * (q.m.rain ? 0.15 : 0.28)))
  return {
    index: i,
    yacht,
    pay: routes[i].pay + yacht.premium,
    day: s.day,
    path: routes[i].path.slice(),
    next: 0,
    x: port[0],
    z: port[1],
    yaw: 0,
    turn: 0,
    speed: 0,
    t: 0,
    hits: 0,
    cool: 0,
    choice: '',
    photo: false,
    phase: 'ready',
    guests,
    practice: l.day === s.day || !guests,
    mods: l.mods.slice(),
    assist: true,
    manual: 0,
    boost: 8,
    trip: 0,
  }
}
export function decide(r, choice) {
  if (r.phase !== 'choice' || !['swim', 'photo'].includes(choice)) return
  r.choice = choice
  if (choice === 'photo') r.path.splice(r.next, 0, routes[r.index].extra)
  r.phase = 'sail'
}
export function tick(r, input, seconds) {
  if (r.phase !== 'sail') return
  let left = limits(seconds, 0, 0.25)
  while (left > 0 && r.phase === 'sail') {
    const dt = Math.min(1 / 60, left)
    left -= dt
    r.t += dt
    r.cool = Math.max(0, r.cool - dt)
    const stick = limits(input.steer || 0, -1, 1)

    const error = bearing(r)
    const assist = r.assist && !stick
    const rudder = assist ? limits(error * 1.7, -1, 1) : stick
    const turbo = input.fast && r.boost > 0
    r.boost = limits(r.boost + dt * (turbo ? -1 : 0.18), 0, 8)
    const desired =
      (input.brake ? 2.5 : turbo ? (r.mods[1] ? 23 : 18) : 10) *
      (assist ? limits(1.3 - Math.abs(error) * 0.67, 0.17, 1) : 1)
    r.speed += (desired - r.speed) * (1 - Math.exp(-dt * 2.4))
    r.turn += (rudder - r.turn) * (1 - Math.exp(-dt * 6))
    r.yaw = angle(r.yaw + r.turn * dt * (1.66 - 0.03 * r.speed))
    const drift = r.index === 1 ? 1.1 * Math.sin(r.t * 0.27 + 0.9) : 0
    r.x += dt * (Math.sin(r.yaw) * r.speed + drift)
    r.z -= dt * Math.cos(r.yaw) * r.speed
    r.trip += r.speed * dt
    if (!assist) r.manual += r.speed * dt
    for (const [x, z, rad] of isles) {
      const a = r.x - x,
        b = r.z - z,
        d = Math.hypot(a, b)
      if (d < rad + 3.2) {
        const n = Math.atan2(a, -b)
        r.x = x + (rad + 3.4) * Math.sin(n)
        r.z = z - (rad + 3.4) * Math.cos(n)
        if (!r.cool) {
          r.hits++
          r.cool = 2.4
        }
        r.speed = 1.2
        const rel = angle(r.yaw - n)
        r.yaw = angle(n + limits(rel, -1.37, 1.37))
      }
    }
    if (Math.hypot(r.x, r.z) > 216) {
      r.x *= 0.981
      r.z *= 0.981
      r.yaw = Math.atan2(-r.x, r.z)
      r.speed = 3
    }
    if (distance(r) < 11) {
      const stop = target(r)
      r.next++
      r.boost = Math.min(8, r.boost + 1)
      if (r.next === r.path.length) r.phase = 'done'
      else if (r.next === 2) r.phase = 'choice'
      else if (stop === routes[r.index].extra) {
        r.phase = 'photo'
        r.focus = 0
      }
    }
  }
}
export const focus = (r) => Math.sin(r.focus * 2.75 - 1.45)
export function shutter(r) {
  if (r.phase !== 'photo') return
  r.photo = Math.abs(focus(r)) < 0.36
  r.phase = 'sail'
}
export const deadline = (r) => [30, 37, 43][r.index] + (r.choice === 'photo' ? [5, 2, 9][r.index] : 0)
export function reward(r) {
  const base = r.guests * r.pay
  const souvenir = r.photo ? 14500 + 8000 * r.mods[2] : 0
  const tip = r.hits === 0 ? 4500 : 0
  const damage = Math.min(base + tip + souvenir, r.hits * 3500)
  const skipper = r.trip > 0 && r.manual >= r.trip * 0.75 && !r.hits ? 9000 : 0
  const sprint = r.t <= deadline(r) && !r.hits ? 5500 : 0
  const paid = base + tip + souvenir + skipper + sprint - damage
  const rating = Math.max(-0.07, 0.04 + (r.choice === 'swim' ? 0.1 : r.photo ? 0.04 : 0) - r.hits * 0.035)
  return { base, souvenir, tip, damage, paid, rating, skipper, sprint }
}
import { supply } from './galas.js'
export function settle(s, r, E) {
  if (r.phase === 'done' && !s.over && r.day === s.day) supply(s, 'sea', r.index)
  if (r.phase !== 'done' || r.practice || s.over || s.day !== r.day || chart(s).day === s.day) return false
  const l = chart(s),
    i = r.index,
    score = reward(r),
    ms = Math.round(r.t * 1000)
  l.day = s.day
  l.trips++
  l.stamps[i]++
  l.net += score.paid
  if (r.photo) l.photos++
  l.best[i] = l.best[i] ? Math.min(l.best[i], ms) : ms
  s.sea = l
  E.book(s, 'Mavi Rota · ' + routes[i].name, score.paid)
  s.rating = E.clamp(s.rating + score.rating, 4, 10)
  E.note(s, r.guests + ' misafirle ' + routes[i].name + ' turu · ' + E.money(score.paid))
  return true
}
