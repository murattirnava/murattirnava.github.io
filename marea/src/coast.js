import {extra,validFloors,swap,extensionWork} from './storeys.js'
import { validShift } from './shift.js'
// Coastal free-build sites have their own capital accounts. Only open sites contribute to room standings.
export const lots = [
  { name: 'Sedef Koyu', land: 195000, mult: 1, special: 'İskeleli otellere +%6 talep' },
  { name: 'Çam Burnu', land: 365000, mult: 1.16, special: 'Spa ve bahçe birlikte +%10 talep' },
  { name: 'Ay Adası', land: 620000, mult: 1.32, special: 'En az iki villaya +%12 talep' },
]
export const pieces = [
  ['Boş', 'Plus', 0, 0, 0],
  ['Lobi', 'ConciergeBell', 98000, 0, 2350],
  ['Otel', 'Hotel', 185000, 6, 4400],
  ['Villa', 'BedDouble', 119000, 2, 1050],
  ['Havuz', 'Waves', 109000, 0, 1800],
  ['Restoran', 'Utensils', 98000, 0, 2100],
  ['Spa', 'Leaf', 111000, 0, 1700],
  ['Bahçe', 'PalmTree', 16000, 0, 240],
]
export const styles = ['Bodrum', 'Taş ev', 'Tropik']
export const fabrics = ['Lacivert', 'Mercan', 'Zeytin']
export const furniture = ['Klasik', 'Hasır', 'Kadife']
export const templates = ['Yazlık', 'Sakin avlu', 'Büyük otel', 'Boş arsa','Panorama 36']
export const patterns = [
  [3, 4, 5, 7, 1, 7, 2, 0, 2],
  [3, 7, 3, 4, 1, 6, 3, 5, 3],
  [5, 4, 3, 2, 1, 2, 2, 6, 2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [2, 4, 5, 7, 1, 6, 2, 7, 2],
]
export function preset(i = 0) {
  if(i===4)return {cells:[...patterns[i]],pier:1,style:0,fabric:2,decor:1,extraFloors:[2,0,0,0,0,0,2,0,2]}
  return { cells: [...patterns[i]], pier: [1, 0, 2, -1][i], style: i % 3, fabric: i % 3, decor: i % 3 }
}
export const freshSite = (i) => ({
  draft: preset(i),
  paid: 0,
  opens: 0,
  rate: 0,
  net: 0,
  nights: 0,
  checks: 0,
  checked: 0,
  steps: 0,
  spent: 0,
})
export function get(s, i) {
  return s.bays?.[i] || freshSite(i)
}
export const copy = (p) => ({ ...p, cells: [...p.cells], ...(p.extraFloors?{extraFloors:[...p.extraFloors]}:{}) })
export const same = (a, b) =>
  !!a &&
  !!b &&
  a.cells.every((v, i) => v === b.cells[i] && extra(a,i)===extra(b,i)) &&
  ['pier', 'style', 'fabric', 'decor'].every((k) => a[k] === b[k])
const int = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max
export const planOK = (p) =>
  !!p &&
  Array.isArray(p.cells) &&
  p.cells.length === 9 && validFloors(p) &&
  p.cells.every((v) => int(v, 0, 7)) &&
  p.cells.filter((v) => v === 1).length <= 1 &&
  int(p.pier, -1, 2) &&
  [p.style, p.decor, p.fabric].every((v) => int(v, 0, 2))
export const playable = (p) => planOK(p) && p.cells.includes(1) && p.cells.some((v) => v === 2 || v === 3)
export function valid(s) {
  if (s.bays === undefined) return true
  return (
    Array.isArray(s.bays) &&
    s.bays.length === 3 &&
    s.bays.every(
      (v, i) =>
        v &&
        planOK(v.draft) &&
        [0, lots[i].land].includes(v.paid) &&
        int(v.spent, v.paid, 1e13) &&
        int(v.rate, -1, 1) &&
        int(v.net, -1e13, 1e13) &&
        int(v.nights, 0, s.day) &&
        int(v.checks, 0, s.day) &&
        int(v.checked, 0, s.day) &&
        int(v.steps, 0, 3) &&
        validShift(v, s.day, i) &&
        (v.live === undefined
          ? !v.opens && !v.nights && !v.checks && !v.steps
          : !!v.paid && playable(v.live) && int(v.opens, 1, s.day + 3)),
    )
  )
}
export function edit(s, i, plan) {
  if (s.over || !int(i, 0, 2) || !planOK(plan)) return false
  s.bays ??= lots.map((_, n) => freshSite(n))
  s.bays[i].draft = copy(plan)
  return true
}
export function place(p, idx, v) {
  if (!int(idx, 0, 8) || !int(v, 0, 7)) return
  const old = p.cells.indexOf(1)
  if (v === 1 && old >= 0) return swap(p,old,idx)
  if(v!==2&&p.extraFloors)p.extraFloors[idx]=0
  p.cells[idx] = v
}
const near = (i, j) => Math.abs((i % 3) - (j % 3)) + Math.abs(Math.floor(i / 3) - Math.floor(j / 3)) === 1
export function design(p, i) {
  const g = p.cells,
    n = (v) => g.filter((k) => k === v).length
  let rooms = 0,
    front = 0,
    building = 0,
    fixed = 0,
    combo = 0,
    noise = 0
  g.forEach((type, j) => {
    const [, , cost, r, upkeep] = pieces[type]
    const beds=r+extra(p,j)*3
    rooms += beds
    building += cost
    fixed += upkeep+extra(p,j)*2320
    if (j < 3) front += beds
    const next = (v) => g.some((k, h) => k === v && near(j, h))
    if ((type === 3 && next(7)) || (type === 5 && next(4)) || (type === 6 && next(7))) combo++
    if (type === 2 && next(5)) noise++
  })
  building+=extensionWork(p)
  const pier = p.pier >= 0
  const bonus = [pier, n(6) && n(7), n(3) >= 2][i] ? [0.06, 0.1, 0.12][i] : 0
  const amenities = Number(n(4) > 0) + Number(n(5) > 0) + Number(n(6) > 0) + Number(pier)
  const stretch = Math.max(0, rooms - 12 - amenities * 5)
  const demand =
    0.58 + amenities * 0.045 + Math.min(4, combo) * 0.032 - noise * 0.04 - stretch * 0.018 + bonus
  const value =
    building + Number(pier) * 72000 + (building ? [0, 33000, 61000][p.style] + [0, 18000, 39000][p.decor] : 0)
  const adr = Math.round(
    lots[i].mult *
      (4400 +
        (front / Math.max(1, rooms)) * 1450 +
        n(3) * 175 +
        amenities * 265 +
        p.style * 165 +
        p.decor * 180),
  )
  return {
    rooms,
    front,
    combo,
    noise,
    stretch,
    bonus,
    amenities,
    demand,
    adr,
    value,
    fixed: fixed + Number(pier) * 1050,
    wait: value > 1450000 ? 3 : value > 950000 ? 2 : 1,
  }
}
export function price(s, i, p = get(s, i).draft) {
  const site = get(s, i),
    old = site.live,
    d = design(p, i)
  let work = d.value
  if (old) {
    work = 0
    const before = old.cells.slice(),
      after = p.cells.slice()
    for (let j = 0; j < 9; j++) if (before[j] === after[j]) before[j] = after[j] = 0
    for (const type of after) {
      if (!type) continue
      const index = before.indexOf(type)
      if (index >= 0) before[index] = 0
      work += index >= 0 ? 7500 : pieces[type][2]
    }
    work += before.filter(Boolean).length * 4000
    work += extensionWork(p,old)
    if (p.pier !== old.pier) work += old.pier === -1 ? 72000 : 10000
    if (p.style !== old.style) work += 38000 + p.style * 16000
    if (p.decor !== old.decor || p.fabric !== old.fabric) work += 15000 + p.decor * 12000
  }
  const land = site.paid ? 0 : lots[i].land
  return { work, land, total: work + land, wait: old ? Math.min(3,1+Math.floor(extensionWork(p,old)/280000)) : d.wait }
}
export function operate(s, i, p, rate, m) {
  const d = design(p, i)
  const share = Math.max(
    0.06,
    Math.min(
      1,
      m.demand * (d.demand - 0.16 * rate) +
        (s.rating - 8.6) * 0.034 +
        (m.rain && p.cells.includes(6) ? 0.1 : 0),
    ),
  )
  const sold = Math.round(share * d.rooms)
  const adr = Math.round(d.adr * m.index * (1 + 0.19 * rate))
  const income = sold * (adr + (p.cells.includes(5) ? 540 : 0) + (p.cells.includes(6) ? 360 : 0))
  const expenses = Math.round(income * 0.14) + sold * 1050 + d.fixed
  return { ...d, adr, sold, income, expenses, net: income - expenses }
}
export const opened = (s, i, day = s.day) => {
  const site = s.bays?.[i]
  return !!site?.live && site.opens <= day
}
export function earnings(s, m, day) {
  return (
    s.bays?.reduce((v, b, i) => v + (opened(s, i, day) ? operate(s, i, b.live, b.rate, m).net : 0), 0) || 0
  )
}
export function close(s, m, note) {
  s.bays?.forEach((b, i) => {
    if (opened(s, i)) {
      b.nights++
      b.net += operate(s, i, b.live, b.rate, m).net
    }
    if (b.opens === s.day + 1) note(s, lots[i].name + ' yarın açılıyor. İlk denetim turu seni bekliyor.')
  })
}
export function build(s, i, landOnly, E) {
  if (s.over || !int(i, 0, 2)) return false
  const b = get(s, i),
    p = b.draft,
    renovating = !!b.live
  if (landOnly ? b.paid : !playable(p) || b.opens > s.day || same(b.live, p)) return false
  const q = price(s, i, p),
    cost = landOnly ? q.land : q.total
  if (cost > s.cash || cost <= 0) return false
  edit(s, i, p)
  const v = get(s, i)
  v.paid = lots[i].land
  v.spent += cost
  if (!landOnly) {
    delete v.shift
    v.live = copy(p)
    v.opens = s.day + q.wait
    v.steps = 0
    v.checked = 0
  }
  const label = lots[i].name + (landOnly ? ' · Arsa' : renovating ? ' · Yenileme' : ' · İnşaat ve tapu')
  E.book(s, label, -cost)
  E.note(s, label + (landOnly ? ' satın alındı.' : ' · Açılış ' + E.calendar(v.opens)))
  return true
}
export const stops = (p) => [p.cells.indexOf(1), p.cells.findIndex((v) => v === 2 || v === 3), 9]
export const progress = (s, i) => (get(s, i).checked === s.day ? get(s, i).steps : 0)
export function inspect(s, i, slot, E) {
  if (!opened(s, i) || s.over) return false
  const b = get(s, i),
    step = progress(s, i)
  if (step >= 3 || slot !== stops(b.live)[step]) return false
  b.checked = s.day
  b.steps = step + 1
  if (b.steps === 3) {
    b.checks++
    E.book(s, lots[i].name + ' · Denetim primi', 12500)
    s.rating = E.clamp(s.rating + 0.025, 4, 10)
    E.note(s, lots[i].name + ' · Misafir turu tamamlandı. +12.500 ₺')
  }
  return true
}

// Compare opening scenarios against the actual site and seasonal rates.
export function feasibility(s,i,E,p=get(s,i).draft){
  const b=get(s,i),quote=price(s,i,p),start=s.day+quote.wait
  const forecasts=[-1,0,1].map(rate=>{
    let net=0,sold=0
    for(let d=start;d<start+30;d++){
      const op=operate(s,i,p,rate,E.market(s,d))
      net+=op.net
      sold+=op.sold
    }
    return {rate,sold,net}
  })
  const lost=b.live?Array.from({length:quote.wait},(_,j)=>operate(s,i,b.live,b.rate,E.market(s,s.day+j)).net).reduce((a,b)=>a+b,0):0
  return {forecasts,lost}
}
export function accelerate(s,i,E){
  if(s.over||s.away||!int(i,0,2))return false
  const b=get(s,i)
  if(!b.live||b.opens<=s.day+1||s.cash<45000)return false
  b.opens--
  b.spent+=45000
  E.book(s,lots[i].name+' · İkinci şantiye ekibi',-45000)
  return true
}
