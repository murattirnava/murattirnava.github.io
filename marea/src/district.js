import {assemble,validKeys,profile,premium} from './city-keys.js'
// Game days, prices and place names here belong to the fictional town.
export const parcels = [
  { name: 'Yel değirmeni', size: 1450, floor: 160000, factor: 0.93 },
  { name: 'Badem tepesi', size: 2300, floor: 255000, factor: 1.12 },
  { name: 'Kale manzarası', size: 3100, floor: 360000, factor: 1.33 },
]
export const projects = [
  { name: 'Taş konak', cost: 300000, n: 10, wait: 2, rate: 4350, base: 11000 },
  { name: 'Teras oteli', cost: 560000, n: 20, wait: 4, rate: 5200, base: 26400 },
  { name: 'Panorama resort', cost: 960000, n: 32, wait: 6, rate: 6100, base: 50500 },
]
export const fleet = [
  { name: 'Marea Classic', price: 0, capacity: 8, premium: 0, color: 0x102e44 },
  { name: 'Mercan 32', price: 215000, capacity: 10, premium: 900, color: 0x982f23 },
  { name: 'Safir 46', price: 485000, capacity: 14, premium: 1800, color: 0x007e81 },
]
export function town(s) {
  return (
    s.city || {
      supply: 0,
      intel: 0,
      fleet: [1, 0, 0],
      yacht: 0,
      visits: 0,
      ride: 0,
      trips: 0,
      partners: [0, 0],
      rep: [0, 0],
      declined: [0, 0],
      plots: parcels.map(() => ({ bid: 0, paid: 0, plan: 0, open: 0, price: 0 })),
      net: 0,
    }
  )
}
export const vessel = (s) => s.personal?.yacht ? {name:'Ada 42',capacity:12,premium:1400,color:0xb78149} : fleet[town(s).yacht]
export const roundOf = (d) => Math.ceil(d / 3)
const int = (v, max, min = 0) => Number.isSafeInteger(v) && v >= min && v <= max
export function validCity(s) {
  if (s.city === undefined) return true
  const c = s.city
  const tuple = (a, n, ok) => Array.isArray(a) && a.length === n && a.every(ok)
  return (
    !!c &&
    int(c.supply, s.day) &&
    int(c.intel, roundOf(s.day)) &&
    tuple(c.fleet, 3, (x) => int(x, 1)) &&
    c.fleet[0] === 1 &&
    int(c.yacht, 2) &&
    c.fleet[c.yacht] === 1 &&
    int(c.visits, 1023) &&
    int(c.ride, s.day) &&
    int(c.trips, c.ride) &&
    int(c.net, 1e13, -1e13) &&
    tuple(c.partners, 2, (x) => int(x, s.day)) &&
    tuple(c.declined, 2, (x) => int(x, s.day)) &&
    tuple(c.rep, 2, (x) => int(x, 10)) &&
    tuple(
      c.plots,
      3,
      (p, i) =>
        p &&
        int(p.bid, roundOf(s.day)) &&
        int(p.paid, 1e6) &&
        (!p.paid || (p.bid && p.paid >= parcels[i].floor)) &&
        int(p.plan, 3) &&
        (p.lastNight===undefined||(p.plan>0&&p.lastNight&&p.open<s.day&&
          int(p.lastNight.net,1000000,-1000000)&&int(p.lastNight.out,projects[p.plan-1].n)&&
          int(p.lastNight.extra,900*projects[p.plan-1].n)))&&
        int(p.price, 1, -1) && validKeys(p,i,projects[p.plan-1]?.n,s.day) &&
        (p.plan ? p.paid > 0 && int(p.open, s.day + projects[p.plan - 1].wait, 1) : p.open === 0),
    )
  )
}
export function register(s, i, m, d = s.day) {
  const lot = town(s).plots[i],
    hotel = projects[lot.plan - 1]
  if (!hotel || lot.open > d) return
  const tariff=band=>Math.round(hotel.rate*parcels[i].factor*(1+0.18*band))
  const rate=tariff(lot.price)
  const share = Math.max(
    0.05,
    Math.min(1, m.demand * (0.73 + 0.045 * i - 0.17 * lot.price) + (s.rating - 8.6) * 0.05),
  )
  const roster=assemble(lot,i,hotel.n,d,Math.round(share*hotel.n),tariff)
  const all=roster.fixed.concat(roster.waiting)
  const sold=all.length, gross=all.reduce((v,k)=>v+k.rate,0)
  const profit=Math.round(gross*0.82-hotel.base-sold*920)
  return {...roster,gross,quote:{profit,rooms:hotel.n,rate,sold}}
}
export function lotQuote(s,i,m,d=s.day){
  return register(s,i,m,d)?.quote??{profit:0,rooms:0,rate:0,sold:0}
}
export function checkIn(s,i,m,id,slot,paidUpgrade=false){
  if(s.over||!Number.isInteger(i)||i<0||i>2||typeof paidUpgrade!=='boolean')return false
  const roster=register(s,i,m)
  if(!roster?.waiting.some(k=>k.id===id)||!roster.available.includes(slot)||
     (paidUpgrade&&!premium(id,i,slot,roster.quote.rooms)))return false
  const lot=s.city.plots[i]
  lot.keys=[...(lot.keys||[]),{id,slot,band:lot.price,paidUpgrade}]
  return true
}
export function earnings(s, m, d) {
  if (!s.city) return 0
  return parcels.reduce((sum, _, i) => sum + lotQuote(s, i, m, d).profit, 0)
}
export function closeTown(s, q, note) {
  if (!s.city) return
  s.city.net += q.district
  s.city.plots.forEach((lot, i) => {
    const roster=register(s,i,q.m)
    if(roster){
      const tonight=roster.fixed.concat(roster.waiting)
      // Automatic arrivals pay base rate. Departures free their key before morning.
      lot.keys=tonight.filter(k=>profile(k.id,i).leave>s.day+1)
        .map(({id,slot,band,paidUpgrade})=>({id,slot,band,paidUpgrade}))
      const departures=tonight.length-lot.keys.length
      lot.lastNight={net:roster.quote.profit,out:departures,
        extra:roster.fixed.reduce((v,k)=>v+(k.paidUpgrade?premium(k.id,i,k.slot,roster.quote.rooms):0),0)}
    }
    if (lot.open === s.day + 1)
      note(s, parcels[i].name + ' · ' + projects[lot.plan - 1].name + ' yarın ilk misafirlerini ağırlayacak.')
  })
}
// Each rival introduces a different segment of individual guests, never committed inventory.
export function referrals(s, d) {
  if (!s.city) return 0
  return s.city.partners.reduce(
    (acc, start, i) => acc + (start && start <= d && d < start + 4 ? 0.048 + 0.006 * s.city.rep[i] : 0),
    0,
  )
}
export function auction(s, i, E) {
  const round = roundOf(s.day),
    p = parcels[i]
  const offers = [0, 1, 2, 3]
    .map((id) => ({ id, amount: p.floor + Math.floor(E.rand(round * 47 + i, id + 814) * 16) * 5000 }))
    .sort((a, b) => b.amount - a.amount)
  return {
    round,
    offers,
    end: round * 3,
    top: offers[0],
    bids: [15000, 35000, 55000, 80000].map((n) => p.floor + n),
  }
}
export function transfer(s) {
  return [
    ['Yeni evli çift', 1, 18500],
    ['Fotoğraf ekibi', 8, 21700],
    ['Festival konuğu', 9, 28500],
    ['Şef buluşması', 3, 23600],
    ['Basın gezisi', 2, 24500],
  ][(s.day - 1) % 5]
}
import { supply } from './galas.js'
export function arrive(s, id, E, trip) {
  if (s.over || !int(id, 9)) return ''
  const c = town(s)
  if (id === 9) c.intel = roundOf(s.day)
  c.visits |= 1 << id
  s.city = c
  const pickup = supply(s, 'city', id)
  if (
    !trip?.done ||
    !trip.vip ||
    trip.from !== 0 ||
    trip.to !== id ||
    trip.day !== s.day ||
    id !== transfer(s)[1] ||
    c.ride === s.day
  )
    return pickup ? 'Davet teslimatı hazır · 16.500 ₺ tasarruf' : ''
  const value = transfer(s)[2] + (trip.rough ? 0 : 7500)
  E.book(s, 'Bodrum · ' + transfer(s)[0], value)
  c.ride = s.day
  c.trips++
  if (!trip.rough) s.rating = E.clamp(s.rating + 0.035, 4, 10)
  const msg = 'Transfer tamamlandı · ' + E.money(value) + (trip.rough ? '' : ' · Konfor primi dahil')
  E.note(s, msg)
  return msg
}
export function transact(s, stop, what, n, E) {
  if (s.over || !int(n, 3) || !int(stop, 9)) return
  const c = town(s)
  function confirm(title, amount = 0) {
    s.city = c
    if (amount) E.book(s, title, -amount)
    E.note(s, title)
    return title
  }
  if (stop === 1 && what === 'yacht' && fleet[n]) {
    const boat = fleet[n],
      cost = c.fleet[n] ? 0 : boat.price
    if (c.yacht === n || cost > s.cash) return
    c.fleet[n] = 1
    if(s.personal)s.personal.yacht=0
    c.yacht = n
    return confirm(boat.name + (cost ? ' filoya katıldı.' : ' sefere hazır.'), cost)
  }
  if ((stop === 2 || stop === 3) && what === 'partner' && n <= 1) {
    const i = stop - 2
    if (c.declined[i] === s.day || (c.partners[i] && s.day - c.partners[i] < 4)) return
    const fee = n ? 28000 : 12000
    if (s.cash < fee) return
    const accepted = n || E.rand(s.day, 530 + i) < 0.38 + c.rep[i] * 0.055 + (s.rating - 8.6) * 0.14
    c.partners[i] = s.day
    if (!accepted) {
      // A failed pitch locks the attempt but brings no guests or cost.
      c.partners[i] = 0
      c.declined[i] = s.day
      return confirm(E.rivals[i] + ' karşı teklifi reddetti. Yarın tekrar görüş.')
    }
    c.rep[i] = Math.min(10, c.rep[i] + 1)
    return confirm(E.rivals[i] + ' · 4 gecelik yönlendirme anlaşması', fee)
  }
  if (stop === 8 && what === 'source') {
    if (s.cash < 18000 || (c.supply && s.day - c.supply < 5)) return
    c.supply = s.day
    return confirm('Çarşı · 5 günlük yerel tedarik', 18000)
  }
  if (stop < 5 || stop > 7) return
  const i = stop - 5,
    lot = c.plots[i],
    p = parcels[i]
  if (what === 'bid' && !lot.paid) {
    const a = auction(s, i, E),
      bid = a.bids[n]
    if (lot.bid === a.round || bid > s.cash) return
    lot.bid = a.round
    if (bid <= a.top.amount)
      return confirm(p.name + ' · ' + E.rivals[a.top.id] + ' önde. Yeni tur ' + (a.end + 1) + '. gün.')
    lot.paid = bid
    return confirm(p.name + ' tapusunu aldın.', bid)
  }
  if (what === 'build' && lot.paid && !lot.plan && projects[n]) {
    const b = projects[n]
    if (s.cash < b.cost) return
    lot.plan = n + 1
    lot.open = s.day + b.wait
    return confirm(p.name + ' · ' + b.name + ' inşaatı başladı.', b.cost)
  }
  if (what === 'rate' && lot.plan && lot.open <= s.day && n <= 2) {
    lot.price = n - 1
    return confirm(p.name + ' tarifesi güncellendi.')
  }
}
