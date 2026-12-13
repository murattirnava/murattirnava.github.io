// A shift is a replayable list of decisions. No cash, rating or time is taken from a client-supplied result.
import { wings } from './floors.js'
export const kits = ['Karartma perdesi', 'Kahve köşesi', 'Yastık menüsü']
export const requests = [
  'Yol boyunca hiç uyuyamadım. Gündüz de zifiri karanlık olsun.',
  'Sabah ilk kahvemi odadan çıkmadan içmek isterim.',
  'Boynum için farklı sertlikte bir yastık seçebilir miyim?',
]
export const praise = [
  'Perdeleri kapattım, öğle güneşini bile hissetmedim.',
  'İlk kahvemi manzaraya karşı içtim.',
  'Aradığım yastığı buldum, çok rahat uyudum.',
]
export const clock = (n) =>
  String(14 + Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0')
export function schedule(plan, day, lot) {
  const levels = wings(plan),
    beds = levels.filter((f) => !f.office).flatMap((f) => f.places.map((no, index) => ({ no, f, index })))
  if (!levels[0]?.office || beds.length < 2) return
  let seed = (day * 7499 + (lot + 1) * 931 + plan.cells.reduce((s, v, i) => s + v * (i + 11), 0)) >>> 0
  const rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return Math.floor((seed / 4294967296) * n)
  }
  function mix(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = rand(i + 1)
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  }
  const n = Math.min(3, beds.length)
  const amen = mix([0, 1, 2]),
    ids = mix([0, 1, 2, 3, 4, 5]),
    times = mix(n === 3 ? [5, 15, 25] : [10, 20])
  const rooms = mix(beds)
    .slice(0, n)
    .map((r, i) => ({ ...r, kit: amen[i], work: times[i] }))
  const list = mix(rooms.slice()).map((r, i) => ({
    id: ids[i],
    kit: r.kit,
    due: [10, 25, 35][i] + 5 * rand(2),
  }))
  return { office: levels[0], rooms, list, extra: day % 2 ? 'İskele pikniği' : 'Gün batımı ikramı' }
}
export function review(schedule, moves = []) {
  if (!schedule || !Array.isArray(moves)) return
  const { rooms, list } = schedule
  const r = { step: 'team', time: 0, stars: 0, fee: 0, premium: 0, rush: true, events: [], double: false }
  for (const k of moves) {
    if (!Number.isInteger(k) || k < 0 || k > 5) return
    if (r.step === 'team' || r.step === 'sale') {
      if (k > 1) return
      if (r.step === 'team') {
        r.double = !!k
        r.fee = k * 3500
      } else {
        r.time += k * 10
        r.premium = k * 4200
      }
      r.step = 'room'
    } else if (r.step === 'room') {
      const g = list[r.events.length],
        room = rooms[k % 3],
        use = k >= 3
      if (!room || r.events.some((e) => e.room === room) || (use && !r.rush)) return
      const work = duration(room, r, use)
      if (use) r.rush = false
      r.time += work
      const match = g.kit === room.kit,
        early = r.time <= g.due
      const stars = 1 + 2 * Number(match) + 2 * Number(early)
      r.stars += stars
      r.events.push({ room, g, time: r.time, stars, match, early, use })
      if (r.events.length === list.length) r.step = 'done'
      else if (r.events.length === 1) r.step = 'sale'
    } else return
  }
  r.perfect = r.stars === list.length * 5
  r.amount = r.stars * 1500 + r.premium - r.fee + (r.perfect ? 3500 : 0)
  r.rating = r.perfect ? 0.05 : r.stars >= list.length * 4 ? 0.02 : 0
  return r
}
export const duration = (room, r, use) => Math.max(5, room.work - (r.double ? 10 : 0) - (use ? 15 : 0))
export function validShift(b, day, lot) {
  const a = b.shift
  if (a === undefined) return true
  if(a?.recovery!==undefined) {
    if(!b.live || !Array.isArray(a.moves)||a.moves.length>5 || !Number.isInteger(a.day))return false
    const r=review(schedule(b.live,a.day,lot),a.moves)
    if(r?.step!=='done'||!r.events.some(e=>e.room.no===a.recovery && e.stars<5))return false
  }
  return (
    !!b.live &&
    Number.isSafeInteger(a?.day) &&
    a.day >= b.opens &&
    a.day <= day &&
    Array.isArray(a.moves) &&
    a.moves.length > 0 &&
    a.moves.length <= 5 &&
    !!review(schedule(b.live, a.day, lot), a.moves)
  )
}
export function play(s, lot, k, E) {
  const b = s.bays?.[lot]
  if (
    !Number.isInteger(lot) ||
    lot < 0 ||
    lot > 2 ||
    !b?.live ||
    b.opens > s.day ||
    s.over ||
    !validShift(b, s.day, lot)
  )
    return false
  const moves = b.shift?.day === s.day ? [...b.shift.moves, k] : [k]
  const r = review(schedule(b.live, s.day, lot), moves)
  if (!r) return false
  b.shift = { day: s.day, moves }
  if (r.step === 'done') {
    E.book(s, 'Karşılama primi · Tesis ' + (lot + 1), r.amount)
    s.rating = E.clamp(s.rating + r.rating, 4, 10)
    E.note(s, 'Karşılama · ' + r.stars + '/' + r.events.length * 5 + ' yıldız · ' + E.money(r.amount))
  }
  return true
}

// The desk's original score stays immutable. A single visit can recover two stars
// for the dinner invitation without recalculating the completed check-in bonus.
export function visitEvents(b,day,lot) {
  if(!b?.live || b.shift?.day!==day)return []
  const r=review(schedule(b.live,day,lot),b.shift.moves)
  if(!r || r.step!=='done')return []
  return r.events.map(e=>e.room.no===b.shift.recovery?{...e,stars:e.stars+2,recovered:true}:e)
}
export function recover(s,lot,no,E) {
  const b=s.bays?.[lot]
  if(s.over||s.cash<1200||b?.shift?.recovery||s.supper?.plan.day===s.day)return false
  const e=visitEvents(b,s.day,lot).find(e=>e.room.no===no)
  if(!e||e.stars>=5)return false
  b.shift.recovery=no
  E.book(s,'Oda '+no+' · Misafir telafisi',-1200)
  s.rating=E.clamp(s.rating+.025,4,10)
  E.note(s,'Oda '+no+' · '+(e.match?'Geç teslim için ikram':kits[e.g.kit])+' · Akşam değerlendirmesi '+(e.stars+2)+'/5')
  return true
}
