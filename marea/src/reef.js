// Orders use the existing hotel occupancy. They never sell a second room.
export const zones = [
  {
    title: 'Sedef Resifi',
    face: 0,
    quote: 'Işığın kabuktan süzüldüğü o anı yakala. Koydaki üç canlının portresini sergime almak istiyorum.',
    reply: 'İlk baskıyı gün doğmadan lobide astık. Bir çocuk annesini geri çağırıp kareyi ona da gösterdi.',
  },
  {
    title: 'Kayıp Liman',
    face: 3,
    quote:
      'Sütunların arasını şimdi kimler ev bellemiş? Çizimlerimin yanına limanın yeni sakinlerini koyalım.',
    reply: 'Çizdiğim liman birden canlandı. Bir sonraki mimarlık kampını burada yapacağız.',
  },
  {
    title: 'Gece Bahçesi',
    face: 2,
    quote: 'Bu gece piyanonun arkasına ışık saçan canlıları yansıtacağım. Üç ayrı renk bulabilir misin?',
    reply: 'Son notada salondaki herkes sustu. Perdede yalnızca denizin ışığı kalmıştı.',
  },
]
export const species = [
  'Deniz kaplumbağası',
  'Kelebek balığı',
  'Benekli vatoz',
  'Akdeniz foku',
  'Ahtapot',
  'Orfoz',
  'Ay denizanası',
  'Mürekkep balığı',
  'Işıklı taraklı',
  'Kambur balina',
]
export const anchors = [
  [0, 2.9, -6.4],
  [-9.6, 2.7, -12.3],
  [9.8, 3.4, -14.4],
  [0, 5, -31],
]
export const fresh = () => ({
  day: 0,
  shots: Array(10).fill(0),
  best: Array(10).fill(0),
  deals: [],
  jobs: 0,
  net: 0,
})
export const data = (s) => s.reef || fresh()
export const seen = (s) => data(s).best.slice(0, 9).filter(Boolean).length
export const ready = (s) => seen(s) === 9
export const taken = (s) => (data(s).day === s.day ? data(s).shots : Array(10).fill(0))
const int = (v, a, b) => Number.isSafeInteger(v) && v >= a && v <= b
const scores = (a) => Array.isArray(a) && a.length === 10 && a.every((x) => int(x, 0, 3))
export function valid(s) {
  const r = s.reef
  if (r === undefined) return true
  return (
    !!r &&
    int(r.day, 1, s.day) &&
    scores(r.best) &&
    scores(r.shots) &&
    r.shots.every((x, i) => x <= r.best[i]) &&
    (!r.best[9] || ready(s)) &&
    int(r.jobs, 0, s.day) &&
    int(r.net, -1e12, 1e12) &&
    Array.isArray(r.deals) &&
    r.deals.length <= 2 &&
    r.deals.every(
      (d, j) =>
        d &&
        int(d.day, Math.max(1, s.day - 1), s.day) &&
        (!j || d.day > r.deals[j - 1].day) &&
        int(d.zone, 0, 2) &&
        int(d.points, 1, 9) &&
        int(d.plan, 0, 1) &&
        int(d.perk, 0, 2),
    )
  )
}
export function capture(s, id, stars) {
  if (s.over || !int(id, 0, 9) || !int(stars, 1, 3) || (id === 9 && !ready(s))) return false
  const r = (s.reef ??= fresh())
  if (r.day !== s.day) {
    r.day = s.day
    r.shots.fill(0)
  }
  r.shots[id] = Math.max(stars, r.shots[id])
  r.best[id] = Math.max(stars, r.best[id])
  return true
}
export const signed = (s, day = s.day) => data(s).deals.find((x) => x.day === day)
export const points = (s, zone) =>
  taken(s)
    .slice(3 * zone, 3 * zone + 3)
    .reduce((a, b) => a + b, 0)
export function partnership(s, zone) {
  const b = s.bays?.[zone]
  return b?.live && b.opens <= s.day ? 1 + Number(b.live.pier >= 0) : 0
}
export function offer(s, zone, plan) {
  return { day: s.day, zone, plan, points: points(s, zone), perk: partnership(s, zone) }
}
export const initial = (d) => (d.plan === 0 ? d.points * (2250 + 250 * d.perk) : -d.points * 1800)
export const unit = (d) => d.points * (155 + 18 * d.perk)
export function income(s, day, count) {
  const d = signed(s, day - 1)
  return (d?.plan === 1 ? unit(d) * count : 0) + (s.reef?.best[9] ? 5500 : 0)
}
export function sign(s, zone, plan, E) {
  if (s.over || !int(plan, 0, 1) || !int(zone, 0, 2) || signed(s) || !points(s, zone)) return false
  const d = offer(s, zone, plan),
    cash = initial(d)
  if (cash < 0 && s.cash + cash < 0) return false
  const r = s.reef
  r.deals.push(d)
  r.net += cash
  r.jobs++
  E.book(s, plan ? 'Resif · Sergi hazırlığı' : 'Resif · Fotoğraf satışı', cash)
  E.note(s, zones[zone].title + (plan ? ' sergisi yarın açılıyor.' : ' fotoğrafları satıldı.'))
  return true
}
export function close(s, q, note) {
  if (!s.reef) return
  const d = signed(s, s.day - 1)
  s.reef.net += q.reef
  if (d?.plan === 1) note(s, zones[d.zone].title + ' · ' + zones[d.zone].reply)
  s.reef.deals = s.reef.deals.filter((x) => x.day === s.day)
}
export const clamp = (x, l, h) => Math.max(l, Math.min(h, x))
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export const size = [1.2, 0.85, 1.65, 1.46, 1.1, 1.05, 0.98, 1.14, 1, 5.6]
export function subject(id, t) {
  const [x, y, z] = anchors[id === 9 ? 3 : id % 3]
  const u = t * (id === 9 ? 0.18 : 0.46) + id * 2.32
  return {
    x: x + Math.sin(u) * size[id] * 0.84,
    y: y + Math.sin(1.75 * u + 0.34) * 0.25,
    z: z + 0.64 * Math.cos(0.8 * u),
    yaw: -0.24 + Math.sin(u * 0.73) * 0.18,
  }
}
export const sinLight = (id, t) => Math.sin(2.14 * t + id * 1.5) > -0.16
export function lens(p, id, t) {
  const a = subject(id, t),
    x = a.x - p.x,
    y = a.y - p.y,
    z = a.z - p.z,
    d = Math.hypot(x, y, z)
  const az = wrap(Math.atan2(x, -z) - p.yaw),
    el = Math.atan2(y, Math.hypot(x, z)) - p.pitch
  const error = Math.hypot(az, el),
    ratio = d / size[id]
  const stars =
    ratio > 7 || ratio < 1.55 || error > 0.295
      ? 0
      : error < 0.088 && ratio >= 2.12 && ratio <= 3.55 && sinLight(id, t)
        ? 3
        : error < 0.18 && ratio < 4.6
          ? 2
          : 1
  return { d, az, el, stars, ratio }
}
export function pilot() {
  return { x: 0, y: 3.25, z: 0, yaw: 0, pitch: -0.042, auto: false }
}
export function step(p, id, t, dt, move) {
  const a = subject(id, t),
    l = lens(p, id, t)
  if (move.x || move.z || move.y) p.auto = false
  if (p.auto) {
    const k = 1 - Math.exp(-dt * 4)
    p.yaw = wrap(p.yaw + l.az * k)
    p.pitch += l.el * k
    const v = clamp(l.d - size[id] * 2.86, -3.5, 6.8) * Math.min(1, dt * 1.7)
    p.x += ((a.x - p.x) * v) / (l.d || 1)
    p.y += ((a.y - p.y) * v) / (l.d || 1)
    p.z += ((a.z - p.z) * v) / (l.d || 1)
  } else {
    const v = dt * 4.7,
      c = Math.cos(p.yaw),
      s = Math.sin(p.yaw)
    p.x += v * (c * move.x + s * move.z)
    p.z += v * (s * move.x - c * move.z)
    p.y += dt * 3 * move.y
  }
  p.y = clamp(p.y, 2.12, 7.5)
  p.x = clamp(p.x, -14, 14)
  p.z = clamp(p.z, -21, 5)
  p.pitch = clamp(p.pitch, -1.16, 1.16)
}
