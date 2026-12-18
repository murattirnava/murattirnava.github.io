import * as Visits from './rituals.js'
import * as Outings from './outings.js'
import * as Life from './life.js'
import * as Rivals from './competition.js'
import * as Stay from './stays.js'
import * as Flex from './allotment.js'
import { validRequest } from './house.js'
import { validSupper } from './supper.js'
import * as Reef from './reef.js'
import * as Cove from './coast.js'
import * as N from './night.js'
import * as G from './galas.js'
import { earnings, closeTown, referrals, validCity } from './district.js'
import { validSea } from './voyage.js'
import { reserved, validWork } from './atelier.js'
import * as S from './season.js'
// Marea • deterministic economy. All monetary values are in whole Turkish lira.
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
export const sum = (a) => a.reduce((s, v) => s + v, 0)
const round = Math.round
export const money = (n) => round(n).toLocaleString('tr-TR') + ' ₺'
export const pct = (n) => '%' + round(n * 100)
export const number = (v, k = 1) => v.toFixed(k).replace('.', ',')
export const date = (d) => new Date(Date.UTC(2027, 5, d))
export const calendar = (d, opt = { day: 'numeric', month: 'long' }) =>
  date(d).toLocaleDateString('tr-TR', { ...opt, timeZone: 'UTC' })
// Outcomes depend only on the day and stream, so inspecting a quote never rerolls it.
export function rand(d, k = 0) {
  let x = Math.imul(2654435761, d + 1) ^ Math.imul(1597334677, k + 9)
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b)
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b)
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}
export const categories = ['Bahçe Deluxe', 'Deniz Deluxe', 'Panorama Süit']
export const base = [4600, 6800, 10200]
export const departments = ['Ön büro', 'Kat hizmetleri', 'Mutfak & servis', 'Teknik servis']
export const wages = [1580, 1360, 1650, 1850]
export const amenities = [
  ['Sahil kanadı', 'BedDouble', 1420000, 'Her katta 6 bahçe, 3 deniz odası ve 1 süit açar.', 3],
  ['Alaçatı mutfağı', 'Utensils', 335000, 'Konaklayan oda başına 320 ₺ ek satış ve daha yüksek talep.', 3],
  [
    'Cabana kulübü',
    'Umbrella',
    480000,
    'Havuzda özel alan açar. Güneşli günlerde oda başına 420 ₺ ek satış.',
    3,
  ],
  ['Taş spa', 'Waves', 650000, 'Oda başına 380 ₺ ek satış, kış aylarında daha güçlü talep.', 3],
  ['Tasarım süitler', 'Gem', 715000, 'Tüm oda sınıflarının piyasa değerini %6 artırır.', 4],
  ['Güneş panelleri', 'Sun', 490000, 'Günlük sabit giderleri %16 düşürür.', 3],
  ['Doğrudan satış', 'Globe', 375000, 'Her aşamada satışların 10 puanını komisyonsuz kanala taşır.', 4],
]
export const cost = (s, i) => round((amenities[i][2] * 1.65 ** s.level[i]) / 1000) * 1000
export const inventory = (s) => [22 + 6 * s.level[0], 10 + 3 * s.level[0], 4 + s.level[0]]
export const capacity = (s) => sum(inventory(s))
export const agencies = [
  'Poyraz Travel',
  'Nereid Holidays',
  'Lale Turizm',
  'Opal Reisen',
  'Maris Events',
  'Atlas Escapes',
]
export const rivals = ['Luna Collection', 'Riva Hotels', 'Vento Group', 'Solis Resorts']
export const cities = [
  'Göcek',
  'Datça',
  'Alaçatı',
  'Kaş',
  'Fethiye',
  'Çeşme',
  'Bodrum',
  'Marmaris',
  'Ayvalık',
  'Antalya',
]
export const properties = Array.from({ length: 40 }, (_, i) => {
  const tier = Math.floor(i / 10),
    rooms = 18 + tier * 42 + Math.floor(rand(i, 23) * 20)
  return {
    id: i,
    rooms,
    name: cities[i % 10] + ' ' + ['Maison', 'Marina', 'Palace', 'Grand'][tier],
    price: round((rooms * (123000 + tier * 31000 + rand(i, 25) * 46000)) / 10000) * 10000,
  }
})
export const events = [
  [
    'İskelede bir akşam',
    'Bir tekne kaptanı, 24 konuğuna gün batımı sofrası ayırmak istiyor. Şefin ekibi ek mesai yapacak.',
    'Özel menü hazırla',
    18500,
    0.06,
    -5,
    'Sadece içecek sun',
    6200,
    0.01,
    0,
    'Utensils',
  ],
  [
    'Süitte klima arızası',
    'Balayı çifti geceyi sıcakta geçirmiş. Çıkış öncesi telafi bekliyorlar.',
    'Tekne turu hediye et',
    -9600,
    0.09,
    0,
    'Özür notu bırak',
    0,
    -0.1,
    0,
    'Wrench',
  ],
  [
    'Sezonun ilk düğünü',
    'Bir çift, iskelede düğün provası talep ediyor. Sessizlik isteyen müdavimler de otelde.',
    'İskeleyi kapat',
    34000,
    -0.09,
    -4,
    'Sakin bir kokteyl düzenle',
    8700,
    0.035,
    -2,
    'Heart',
  ],
  [
    'Erken varış',
    'Sabah uçağıyla gelen bir grup odalarını bekliyor. Havuz henüz açılmadı.',
    'Ekibe mesai yaz',
    -5200,
    0.075,
    3,
    'Normal saati beklet',
    0,
    -0.07,
    0,
    'Clock',
  ],
  [
    'Usta şefin daveti',
    'Yerel üreticilerin katılacağı bir tadım gecesi için karar vermen gerekiyor.',
    'Terası aç',
    12100,
    0.04,
    -5,
    'Ekibe izin ver',
    -2500,
    0,
    9,
    'Utensils',
  ],
  [
    'İskelede bakım',
    'Ahşap iskeledeki yıpranmayı teknik ekip bildirdi.',
    'Bugün onar',
    -11000,
    0.04,
    -1,
    'İskeleyi kapat',
    -1200,
    -0.09,
    2,
    'Anchor',
  ],
  [
    'Son dakika çekimi',
    'Bir moda markası havuz başında üç saatlik çekim yapmak istiyor.',
    'Çekime izin ver',
    25500,
    -0.08,
    -3,
    'Havuzu açık tut',
    0,
    0.025,
    0,
    'Camera',
  ],
  [
    'Yıldönümü sürprizi',
    'Beşinci kez gelen misafirlerimiz bu akşam evlilik yıldönümünü kutluyor.',
    'Odalarına çiçek yolla',
    -3300,
    0.065,
    1,
    'Kart imzala',
    -250,
    0.01,
    0,
    'Gift',
  ],
  [
    'Tedarik sıkıntısı',
    'Kahvaltıda kullandığımız mandalina reçeli tükeniyor. Köy kooperatifinde stok var.',
    'Yerel ürün al',
    -5800,
    0.07,
    3,
    'Menüyü daralt',
    3100,
    -0.055,
    0,
    'Coffee',
  ],
  [
    'Servis planı',
    'Geç uçuşu olan konuklarımız otelden ayrılmadan önce dinlenmek istiyor.',
    'Lobide ikram yap',
    -2100,
    0.045,
    -1,
    'Ücretli transfer sat',
    6700,
    -0.02,
    1,
    'ConciergeBell',
  ],
  [
    'Marinada yarış',
    'Yelkenciler sabah 05.00’te kahvaltı talep ediyor.',
    'Özel büfe aç',
    16000,
    0.045,
    -7,
    'Paket hazırla',
    2400,
    0.005,
    0,
    'Sailboat',
  ],
  [
    'Gece vardiyası',
    'Gece müdürü yoğun vardiya sonrası iki çalışanının dinlenmesini istiyor.',
    'Takviye personel çağır',
    -7400,
    0.025,
    11,
    'Ekibi vardiyada tut',
    0,
    -0.025,
    -5,
    'Users',
  ],
  [
    'Zeytin hasadı',
    'Bir üretici, bahçesinde misafirlerimize özel hasat gezisi teklif etti.',
    'Tur düzenle',
    12400,
    0.025,
    -4,
    'Personel gezisi yap',
    -4800,
    0,
    12,
    'Leaf',
  ],
  [
    'Misafir yorumu',
    'Çocuğunun kaybolan oyuncağı için bir aile resepsiyondan yardım bekliyor.',
    'Yeni oyuncak al',
    -1700,
    0.06,
    1,
    'Arama kaydı aç',
    0,
    -0.01,
    0,
    'MessageCircle',
  ],
  [
    'Kıyı temizliği',
    'Yakındaki koyun temizliği için gönüllü ekip toplanıyor.',
    'Ulaşımı üstlen',
    -6500,
    0.075,
    6,
    'Sadece su gönder',
    -900,
    0.01,
    1,
    'Waves',
  ],
  [
    'Terasta konser',
    'Akustik müzik grubu bir gecelik sahne teklif ediyor.',
    'Biletli etkinlik yap',
    19800,
    -0.055,
    -3,
    'Dinleti düzenle',
    -4500,
    0.055,
    2,
    'Music',
  ],
]
export const eventFor = (d) => events[d === 1 ? 0 : Math.floor(rand(d, 51) * events.length)]
export const goals = [
  ['İlk misafirler', 'Lobide bugünün kararını ver.', (s) => +!!s.decision, 1, 12000],
  ['Masada ilk imza', 'Bir acente veya grup kontratı imzala.', (s) => s.signed, 1, 35000],
  ['Sözünü tut', 'Kârlı bir gün kapat.', (s) => s.green, 1, 25000],
  ['İz bırak', 'İlk kalıcı yatırımı tamamla.', (s) => sum(s.level), 1, 55000],
  ['Dolu dolu', 'En az %85 dolulukla üç gün kapat.', (s) => s.full, 3, 70000],
  ['Ev sahibi', 'On gün boyunca kâr et.', (s) => s.green, 10, 120000],
  ['Müdavimler', 'Bir günü 9,0 ve üzeri puanla kapat.', (s) => s.best * 10, 90, 150000],
  ['Yeni kanat', 'Otelini 46 odaya çıkar.', capacity, 46, 200000],
  ['İlk şube', 'İkinci tesisi satın al.', (s) => S.owned(s).length, 1, 250000],
  ['Adını duyur', 'Otuz gün kâr et.', (s) => s.green, 30, 380000],
  ['Ege zinciri', 'Ana otelinle birlikte 4 tesise ulaş.', (s) => s.owned.length + 1, 4, 500000],
  ['Kıyıların sahibi', '10 oteli aynı anda yönet.', (s) => s.owned.length + 1, 10, 1000000],
  ['Marea mirası', '20 oteli aynı anda yönet.', (s) => s.owned.length + 1, 20, 2500000],
  ['Tüm kıyı', 'Kırk tesisi de portföyüne kat.', (s) => S.owned(s).length, 40, 5000000],
]
export function mission(s) {
  if (s.goal < goals.length) return goals[s.goal]
  const target = (s.goal - goals.length + 1) * 365
  return ['Bir yıl daha', 'İşletmeni ' + target + ' gün açık tut.', (s) => s.day - 1, target, 1000000]
}
export function fresh() {
  return {
    v: 1,
    day: 1,
    minute: 540,
    cash: 1250000,
    rates: base.slice(),
    staff: [3, 5, 5, 2],
    level: amenities.map(() => 0),
    rating: 8.6,
    condition: 94,
    morale: 84,
    training: 0,
    decision: 0,
    boost: 0,
    contracts: [],
    closed: [],
    talk: {},
    signed: 0,
    goal: 0,
    best: 0,
    full: 0,
    green: 0,
    history: [],
    notes: [],
    owned: [],
    owners: {},
    debt: 0,
    term: 0,
    service: 1,
    menu: 1,
    pool: 1,
    ledger: [],
    auto: false,
    maintenance: false,
    seen: 0,
    over: false,
    total: 0,
    yearProfit: 0,
  }
}
export function book(s, desc, value) {
  s.cash += value
  s.ledger.push([desc, value])
}
export function note(s, desc) {
  s.notes.unshift([s.day, desc])
  s.notes.length = Math.min(40, s.notes.length)
}
export function reward(s) {
  const out = []
  while (true) {
    const [name, , get, target, prize] = mission(s)
    if (get(s) + 1e-8 < target) break
    s.goal++
    book(s, name, prize)
    out.push(name + ' · +' + money(prize))
    note(s, out.at(-1))
  }
  return out
}
export function market(s, d = s.day) {
  const m = date(d).getUTCMonth(),
    weekend = [5, 6].includes(date(d).getUTCDay())
  const rain =
    d !== 1 && rand(d, 34) < [0.38, 0.35, 0.24, 0.18, 0.13, 0.05, 0.01, 0.025, 0.08, 0.16, 0.29, 0.42][m]
  const temperature =
    [14, 15, 18, 22, 25, 29, 33, 34, 29, 24, 19, 15][m] + Math.floor(rand(d, 98) * 5) - 2 - (rain ? 3 : 0)
  const fest =
    d % 27 >= 23
      ? 'Yelken haftası'
      : d % 19 === 8
        ? 'Gastronomi festivali'
        : d % 39 === 16
          ? 'Marina konseri'
          : ''
  const season = [0.49, 0.5, 0.58, 0.7, 0.84, 1, 1.13, 1.16, 0.99, 0.78, 0.6, 0.56][m]
  const demand =
    season +
    (weekend ? 0.105 : 0) +
    (fest ? 0.21 : 0) -
    (rain ? 0.08 : 0) +
    (d === 1 ? 0 : (rand(d, 13) - 0.5) * 0.13)
  const index = 0.53 + season * 0.47 + (weekend ? 0.09 : 0) + (fest ? 0.15 : 0) + (rand(d, 16) - 0.5) * 0.06
  const competitors = rivals.map(
    (_, i) => round((4600 * (s.groups?.[i].failed ? 1 : index + (s.groups ? [.11,-.09,-.05,0][i]+s.groups[i].stars*.018+(s.groups[i].occ-75)*.001 : 0) + (i - 1.5) * 0.058 + (rand(d, 54 + i) - 0.5) * 0.085)) / 50) * 50,
  )
  return { rain, temperature, fest, demand, competitors, index: sum(competitors) / 4 / 4600, weekend, season }
}
export const recommended = (s, d = s.day) =>
  base.map(
    (p) => round((p * market(s, d).index * (1 + s.level[4] * 0.06 + (s.rating - 8.5) * 0.03)) / 50) * 50,
  )
export function offers(s) {
  return [0, 1, 2].map((i) => {
    const d = s.day,
      k = i + 32,
      q = round(rand(d, k) * 3) + [4, 6, 8][i],
      n = [7, 14, 3][i],
      commission = [0.16, 0.2, 0.06][i]
    const rack =
      round((4600 * market(s).index * (1 + s.level[4] * 0.06) * (1 + 0.05 * rand(d, k + 3))) / 50) * 50
    const eb = [0.1, 0.14, 0][i],
      av = [0.3, 0.6, 0.15][i],
      counter = s.talk[i] || 0
    const net = round(rack * (1 - eb) * (1 - commission) * (1 + counter * 0.05))
    return {
      i,
      agent: agencies[(d - 1 + i * 2) % 6],
      q,
      n,
      rack,
      eb,
      av,
      commission,
      counter,
      net,
      amount: q * net * n,
      advance: Math.floor(net * q * av) * n,
      limit: 1 + Math.floor(rand(d, k + 10) * 3),
    }
  })
}
export const active = (s, c, d) =>
  d >= Math.max(s.day, c.start || 0) && d < Math.max(s.day, c.start || 0) + c.left
export function free(s, n = 14, start = s.day, inventoryOnly = false) {
  if (!inventoryOnly && s.contracts.some(c=>c.exclusive && active(s,c,start))) return 0
  let peak = 0
  for (let day = start; day < start + n; day++)
    peak = Math.max(peak, sum(s.contracts.filter((c) => active(s, c, day)).map((c) => Flex.quantity(c,day-s.day))))
  return inventory(s)[0] - peak
}
export function sign(s, i) {
  const c = offers(s)[i]
  if (s.over || !c || free(s, c.n) < c.q || s.closed.includes(i)) return false
  s.contracts.push({ ...c, left: c.n })
  s.signed++
  s.closed.push(i)
  book(s, c.agent + ' avansı', c.advance)
  note(s, c.agent + ' ile ' + c.q + ' oda, ' + c.n + ' gece garantili satış.')
  return true
}
export function counter(s, i) {
  const c = offers(s)[i]
  if (!c || s.closed.includes(i)) return false
  if (c.counter >= c.limit) {
    s.closed.push(i)
    return false
  }
  s.talk[i] = c.counter + 1
  return true
}
export function choose(s, i) {
  if (s.decision || ![1, 2].includes(i)) return
  const e = eventFor(s.day),
    j = i === 1 ? 2 : 6
  s.decision = i
  book(s, e[j], e[j + 1])
  s.rating = clamp(s.rating + e[j + 2], 4, 10)
  s.morale = clamp(s.morale + e[j + 3], 15, 100)
  note(s, e[0] + ' · ' + e[j])
}
export const loan = 1500000
export const instalment = 28000
export const packagePrice = (s, id) => round(properties[id].price * (s.owners[id] !== undefined ? 1.35 : 1))
// Branch decisions belong to a single property. Legacy saves have no portfolio object.
export const experiences = [
  ['Koyda gün batımı', 'Yelken turu', 'Sailboat'],
  ['Badem bahçesi', 'Bahçede tadım', 'Leaf'],
  ['Rüzgâr kulübü', 'Sörf dersi', 'Waves'],
  ['Sualtı keşfi', 'Dalış turu', 'Anchor'],
  ['Ölüdeniz rotası', 'Lagün turu', 'Sun'],
  ['Plaj kulübü', 'Cabana servisi', 'PalmTree'],
  ['Marina geceleri', 'Teras konseri', 'Music'],
  ['Çam ormanı', 'Orman yürüyüşü', 'Leaf'],
  ['Zeytin hasadı', 'Zeytinyağı tadımı', 'Utensils'],
  ['Toros rotası', 'Kanyon gezisi', 'Compass'],
]
export const styles = ['Butik otel', 'Yat oteli', 'Saray oteli', 'Büyük resort']
export const branchProjects = [
  ['Tasarım odalar', 'Piyasa fiyatını her seviyede %7 yükseltir.', 'Armchair'],
  ['Özel cabana', 'Her dolu oda için 240 ₺ net ek satış sağlar.', 'PalmTree'],
  ['Güneş enerjisi', 'Sabit gideri her seviyede %12 düşürür.', 'Sun'],
]
export const tier = (id) => Math.floor(id / 10)
export const current = (s) => (s.owned.includes(s.selected) ? s.selected : -1)
export const branchState = (s, id) =>
  s.portfolio?.[id] || {
    rate: 0,
    service: 1,
    projects: [0, 0, 0],
    rating: 8.2 + rand(id, 50) * 0.63,
    open: 0,
    experience: false,
    nights: 0,
    earned: 0,
    paid: 0,
  }
export function branchQuote(s, id, d = s.day, marketData = market(s, d)) {
  const hotel = properties[id],
    state = branchState(s, id),
    star = tier(id),
    region = id % 10
  const { rooms } = hotel,
    { projects, service, rating } = state,
    m = marketData
  const local = m.demand + (rand(d, 236 + region) - 0.5) * 0.135 + (region === 9 && m.season < 0.8 ? 0.19 : 0)
  const guide =
    50 *
    round(
      ((4050 + star * 680 + region * 48) * m.index * (1 + 0.07 * projects[0] + 0.028 * (rating - 8.5))) / 50,
    )
  const rate = state.rate || guide
  const demand =
    (local * 0.815 + 0.052 * (rating - 8.4) + 0.014 * (s.rating - 8) + 0.034 * (service - 1)) *
    Math.exp(-1.63 * (rate / guide - 1))
  const sold = clamp(round(rooms * demand), 0, rooms)
  const occ = sold / rooms,
    roomRevenue = sold * rate
  const extra = sold * (projects[1] * 240 + [190, 410, 735][service])
  const guests = round(sold * (state.experience ? (m.rain ? 0.11 : 0.35) + rand(id, d + 152) * 0.26 : 0))
  const tours = guests * (820 + 30 * region)
  const overhead =
    round((s.holding ? .94 : 1) * rooms * (920 + star * 115) * (1 - 0.12 * projects[2]) * (1 - 0.05 * S.level(s, 3))) +
    (state.experience ? 200 * round(rooms * 0.7) : 0)
  const rent = state.until ? S.leaseTerms(id).rent : 0
  const costs =
    rent + round(roomRevenue * 0.137) + overhead + sold * (1240 + star * 145 + [0, 395, 886][service])
  const profit = roomRevenue + extra + tours - costs
  const target = clamp(
    8.55 +
      0.56 * (service - 1) +
      projects[0] * 0.13 +
      projects[1] * 0.08 +
      (state.experience ? 0.21 : 0) -
      Math.max(0, rate / guide - 1) * 2.3 -
      Math.max(0, occ - 0.93) * 2.2,
    4,
    10,
  )
  return {
    id,
    rooms,
    guide,
    rate,
    sold,
    occ,
    profit,
    roomRevenue,
    extra,
    tours,
    rent,
    costs,
    guests,
    target,
    rating,
    m,
  }
}
export function branchIncome(s, m, d = s.day) {
  return sum(s.owned.map((id) => (s.portfolio?.[id]?.until < d ? 0 : branchQuote(s, id, d, m).profit)))
}
export function siteCost(s, id, i) {
  const b = branchState(s, id)
  return 1000 * round(properties[id].rooms * [19, 12, 15][i] * (1 + b.projects[i] * 0.7))
}
export function manage(s, id, key, n) {
  if (!s.owned.includes(id) || s.over) return 'Önce tesisi devral.'
  const b = branchState(s, id)
  if (key === 'service' && [0, 1, 2].includes(n)) b.service = n
  else if (key === 'experience') b.experience = !b.experience
  else if (key === 'auto') b.rate = 0
  else if (key === 'price' && [-1, 1].includes(n))
    b.rate = clamp(branchQuote(s, id).rate + n * 250, 1500, 21500)
  else if (key === 'project' && [0, 1, 2].includes(n)) {
    if (b.projects[n] >= 3) return 'Bu yatırım tamamlandı.'
    const price = siteCost(s, id, n)
    if (s.cash < price) return 'Ortak kasada yeterli para yok.'
    const label = properties[id].name + ' · ' + branchProjects[n][0]
    book(s, label, -price)
    note(s, label)
    b.projects[n]++
    b.paid += price
  } else return 'Geçersiz seçim.'
  s.portfolio ??= {}
  s.portfolio[id] = b
  return ''
}
function settleBranches(s, m) {
  if (!s.owned.length) return
  s.portfolio ??= {}
  for (const id of s.owned) {
    const b = branchState(s, id),
      q = branchQuote(s, id, s.day, m)
    b.earned += q.profit
    b.nights++
    b.rating = clamp(b.rating + (q.target - b.rating) * 0.19, 4, 10)
    s.portfolio[id] = b
  }
}
function validPortfolio(s) {
  if (s.selected !== undefined && s.selected !== -1 && !s.owned.includes(s.selected)) return false
  if (!s.portfolio) return s.portfolio === undefined
  if (Array.isArray(s.portfolio) || typeof s.portfolio !== 'object') return false
  return Object.entries(s.portfolio).every(
    ([id, b]) =>
      String(+id) === id &&
      s.owned.includes(Number(id)) &&
      b &&
      typeof b === 'object' &&
      Number.isInteger(b.rate) &&
      (b.rate === 0 || (b.rate >= 1500 && b.rate <= 21500)) &&
      [0, 1, 2].includes(b.service) &&
      Array.isArray(b.projects) &&
      b.projects.length === 3 &&
      b.projects.every((n) => Number.isInteger(n) && n >= 0 && n <= 3) &&
      typeof b.experience === 'boolean' &&
      [b.rating, b.nights, b.paid, b.earned, b.open].every(Number.isFinite) &&
      b.rating >= 4 &&
      b.rating <= 10,
  )
}
export function staffing(s, sold) {
  const need = [
    Math.ceil(sold / 12),
    Math.ceil(sold / 6),
    Math.ceil(sold * (s.menu === 2 ? 0.205 : 0.166)),
    Math.ceil(capacity(s) / 22),
  ]
  const coverage = need.map((v, i) => clamp(s.staff[i] / Math.max(1, v), 0, 1.12))
  return { need, coverage, eff: sum(coverage) / 4 }
}
export function quote(s, d = s.day) {
  const m = market(s, d),
    inv = inventory(s),
    rooms = capacity(s),
    due = s.contracts.filter((c) => active(s, c, d))
  const qty=c=>Flex.quantity(c,d-s.day)
  const pickup=sum(due.map(c=>qty(c)-c.q))
  const guaranteed = sum(due.map(qty)),
    deal = sum(due.map((c) => c.net * qty(c))),
    deferred=sum(due.map(c=>c.lag ? c.net*qty(c)-c.advance/c.n : 0)),
    collection=Flex.due(s,d),
    offset = sum(due.map((c) => c.advance / c.n))
  const rates = S.price(s, d, s.auto && d > s.day ? recommended(s, d) : s.rates),
    bench = recommended(s, d)
  const staying=Stay.active(s,d), dirty=Stay.turnover(s,d)
  const locked=inv.map((_,i)=>staying.filter(a=>Stay.kind(a.no)===i).length)
  const sold = inv.map((num, i) => {
    const blocked=dirty.filter(a=>Stay.kind(a.no)===i).length
    const appeal =
      0.78 * m.demand +
      referrals(s, d) +
      (s.rating - 8.6) * 0.055 +
      (s.condition - 90) * 0.0025 +
      (s.service - 1) * 0.034 +
      Math.max(0, s.boost - (d - s.day)) * 0.025 +
      s.level[1] * 0.013 +
      s.level[3] * (m.season < 0.86 ? 0.052 : 0.009) +
      (s.pool ? 0 : -0.042)
    const pressure=s.groups?clamp((sum(m.competitors.filter((_,i)=>!s.groups[i].failed))/Math.max(1,s.groups.filter(r=>!r.failed).length)/4600/m.index-1)*.35,-.055,.055)+s.groups.filter(r=>r.failed).length*.023:0
    const ratio = rates[i] / bench[i]
    const demand = (appeal+pressure) * Math.exp(-1.72 * (ratio - 1)) * (0.97 + rand(d, 9 + i) * 0.07)
    return clamp(round(num * demand), locked[i], num - blocked - (i ? 0 : guaranteed))
  })
  const count = sum(sold) + guaranteed,
    occ = count / rooms
  const confirmed=sum(staying.map(a=>a.rate))
  const individual = confirmed + sum(sold.map((q, i) => (q-locked[i]) * rates[i])),
    revenue = individual + deal
  const direct = clamp(
    0.32 +
      S.level(s, 0) * 0.04 +
      (s.night?.keys === 63 ? 0.05 : 0) +
      Math.min(0.12, (s.season?.loyal || 0) * 0.01) +
      0.1 * s.level[6] +
      (s.rating - 8.5) * 0.035 +
      (s.boost > d - s.day ? 0.17 : 0),
    0,
    0.94,
  )
  const fee = round((individual-confirmed) * (1 - direct) * 0.18)
  const outing=Outings.accounting(s,d,count,m.rain)
  const visits=Visits.totals(s,d)
  const extra = visits.fee + (outing?outing.buyers*outing.ticket:0) +
    count *
    ([400, 820, 1420][s.menu] +
      320 * s.level[1] +
      (s.pool ? (m.rain ? 80 : 420) * s.level[2] + 175 : 0) +
      380 * s.level[3])
  const serviceCost = visits.cost + (outing?outing.buyers*outing.cost+outing.bus:0)+round(
    (s.holding ? .94 : 1) * (1 - 0.04 * S.level(s, 1)) *
      (s.city?.supply && d >= s.city.supply && d - s.city.supply < 5 ? 0.83 : 1) *
      count *
      ([590, 780, 1020][s.service] +
        [230, 450, 850][s.menu] +
        s.level[1] * 125 +
        s.level[3] * 125 +
        s.level[2] * 88),
  )
  const payroll = sum(s.staff.map((v, i) => v * wages[i]))
  // Renewals, utilities and insurance grow with the scale of the property.
  const upkeep=round(clamp((d-1)/28,0,1)*(rooms*590+revenue*.055))
  const fixed = upkeep+round((14200 + (rooms * 2480) / 10 + (s.pool ? 4300 : 0)) * (1 - 0.16 * s.level[5]))
  const branch = branchIncome(s, m, d),
    district = earnings(s, m, d),
    reef = Reef.income(s, d, count),
    coast = Cove.earnings(s, m, d)
  const installment = s.term > d - s.day ? instalment : 0
  const profit =
    revenue +
    extra -
    fee -
    serviceCost -
    payroll -
    fixed +
    branch +
    district +
    reef +
    coast -
    (installment ? 3000 : 0)
  const flow = profit + (outing?.bus||0) + collection - deferred - offset - (installment ? 25000 : 0)
  const crew = staffing(s, count)
  const value = count === guaranteed ? 1 : individual / Math.max(1, sum(sold.map((q, i) => q * bench[i])))
  const satisfaction = clamp(
    8.95 +
      0.12 * S.level(s, 2) +
      (crew.eff - 1) * 3.8 +
      (s.condition - 90) * 0.022 +
      (s.morale - 80) * 0.018 +
      (s.service - 1) * 0.38 +
      (s.menu - 1) * 0.18 +
      s.training * 0.11 +
      s.level[4] * 0.035 -
      (s.pool ? 0 : 0.36) -
      Math.max(0, value - 1.02) * 2.6,
    4,
    10,
  )
  return {
    m,
    inv,
    rooms,
    sold,
    count,
    rates,
    guaranteed,
    pickup, confirmed, deferred, collection, outing, visits,
    occ,
    deal,
    individual,
    fee,
    direct,
    extra,
    serviceCost,
    payroll,
    fixed, upkeep,
    revenue,
    profit,
    branch,
    district,
    coast,
    reef,
    flow,
    offset,
    crew,
    satisfaction,
    installment,
    adr: round(revenue / Math.max(1, count)),
    revpar: round(revenue / rooms),
    trevpar: round((revenue+extra)/rooms),
    gop: revenue+extra-fee-serviceCost-payroll-fixed,
    goppar: round((revenue+extra-fee-serviceCost-payroll-fixed)/rooms),
  }
}
export function purchase(s, key, index) {
  const price =
    key === 'buy'
      ? packagePrice(s, index)
      : key === 'build'
        ? cost(s, index)
        : { care: 34000, teach: 60000, boost: 24000, rest: 18000 }[key]
  if (!price || price > s.cash) return 'Bu işlem için kasada yeterli para yok.'
  let label
  if (key === 'build') {
    if (s.level[index] >= amenities[index][4]) return 'Son aşamaya ulaştın.'
    label = amenities[index][0]
    s.level[index]++
  } else if (key === 'buy') {
    if (reserved(s, index)) return 'Tesis yenileniyor.'
    if (s.owned.includes(index)) return 'Bu tesis zaten sana ait.'
    label = properties[index].name
    s.owned.push(index)
    s.selected = index
    s.portfolio ??= {}
    s.portfolio[index] = { ...branchState(s, index), paid: price, open: s.day }
    if(s.groups && s.owners[index]!==undefined)s.groups[s.owners[index]].cash+=price
    delete s.owners[index]
  } else if (key === 'care') {
    if (s.condition >= 100 || s.maintenance) return 'Bakım tamamlandı.'
    label = 'Genel bakım'
    s.condition = Math.min(100, s.condition + 28)
    s.maintenance = true
  } else if (key === 'teach') {
    if (s.training >= 5) return 'Tüm eğitimleri tamamladın.'
    label = 'Ekip eğitimi'
    s.training++
    s.morale = clamp(s.morale + 8, 15, 100)
  } else if (key === 'boost') {
    if (s.boost) return 'Kampanya hâlâ aktif.'
    label = 'Dijital kampanya'
    s.boost = 4
  } else if (key === 'rest') {
    if (s.morale >= 100) return 'Ekip morali tam.'
    label = 'Ekip primi'
    s.morale = Math.min(100, s.morale + 18)
  } else return 'Geçersiz işlem.'
  book(s, label, -price)
  note(s, label + ' · ' + money(-price))
  return ''
}
export function forecast(s) {
  return Array.from({ length: 7 }, (_, i) => quote(s, s.day + i))
}
export function advance(s) {
  if (s.over) return
  if (!s.decision) choose(s, 2)
  const q = quote(s),
    start = s.cash - sum(s.ledger.map((item) => item[1]))
  const night = N.settle(s, q, { book, note })
  settleBranches(s, q.m)
  closeTown(s, q, note)
  Cove.close(s, q.m, note)
  const reef = Reef.signed(s, s.day - 1)
  Reef.close(s, q, note)
  s.cash += q.flow
  s.total += q.profit
  s.yearProfit += q.profit
  if (s.debt) {
    s.term--
    s.debt -= 25000
  }
  s.rating = clamp(s.rating + (q.satisfaction - s.rating) * 0.16, 4, 10)
  s.morale = clamp(s.morale + clamp((q.crew.eff - 1) * 16, -8, 2) + s.training * 0.18 - 0.65, 15, 100)
  s.condition = clamp(s.condition - (0.65 + 0.8 * q.occ) / q.crew.coverage[3], 10, 100)
  const gala = G.settle(s, { book, note, clamp, money, market }, true)
  const season = S.settle(s, q)
  Outings.settle(s,q,note,money)
  Visits.close(s,q,{note,money})
  Stay.settle(s,q,{clamp,note})
  Flex.settle(s,q,{free,market,note,calendar,money,clamp})
  s.contracts = s.contracts.filter((c) => {
    if (c.start > s.day) return true
    if (--c.left === 0) {
      note(s, c.agent + ' anlaşması tamamlandı. ' + c.q + ' oda serbest.')
      return false
    }
    return true
  })
  if (q.profit > 0) s.green++
  if (q.occ >= 0.85) s.full++
  s.best = Math.max(s.best, s.rating)
  const earned = reward(s)
  Rivals.settle(s,q,{properties,reserved,clamp,rand,note,rivals})
  const review =
    s.condition < 67
      ? 'Konum güzel ama odanın bakıma ihtiyacı var.'
      : q.crew.eff < 0.9
        ? 'Manzara harika, servisi epey bekledik.'
        : q.satisfaction > 9.15
          ? [
              'Kahvaltıda herkes bizi ismimizle karşıladı. Yine geleceğiz!',
              'Gün batımında iskelede olmak unutulmazdı.',
              'Ekibin ilgisine hayran kaldık.',
            ][s.day % 3]
          : q.satisfaction > 8.3
            ? 'Havuz ve odamız çok güzeldi. Tekrar gelmek isteriz.'
            : 'Fiyatına göre hizmeti biraz zayıf bulduk.'
  const report = {
    day: s.day,
    profit: q.profit,
    flow: s.cash - start,
    occ: q.occ,
    rating: s.rating,
    adr: q.adr,
    revpar: q.revpar,
    revenue: q.revenue + q.extra,
    review,
  }
  s.history.push(report)
  if (s.history.length > 365) s.history.shift()
  let yearly
  if (date(s.day).getUTCMonth() === 4 && date(s.day).getUTCDate() === 31) {
    yearly = s.yearProfit
    note(s, 'Yıl sonu faaliyet sonucu · ' + money(yearly))
    s.yearProfit = 0
  }
  const changes = s.ledger
  s.decision = 0
  s.maintenance = false
  s.talk = {}
  s.closed = []
  s.ledger = []
  s.boost = Math.max(0, s.boost - 1)
  s.day++
  s.minute = 480
  if (s.auto) s.rates = recommended(s)
  if (s.cash < -500000) s.over = true
  return {
    ...report,
    q,
    earned,
    changes,
    yearly,
    season,
    gala,
    night,
    reef: reef?.plan === 1 ? reef : undefined,
  }
}
export function borrow(s) {
  if (s.debt || s.over) return false
  s.term = 60
  s.debt = loan
  book(s, 'İşletme kredisi', loan)
  return true
}
export function validSave(s) {
  if (!s || typeof s !== 'object' || !Array.isArray(s.contracts)) return false
  // No markup or non-finite values from a portable save are ever accepted.
  const safe = (node) => {
    if (typeof node === 'number') return Number.isFinite(node) && Math.abs(node) < 1e15
    if (typeof node === 'string') return node.length < 400 && !/[<>]/.test(node)
    if (typeof node === 'boolean') return true
    if (node === null || typeof node !== 'object') return false
    return Object.keys(node).every((k) => /^[a-zA-Z0-9]+$/.test(k) && k !== 'constructor' && safe(node[k]))
  }
  if (!safe(s) || !validRequest(s) || !Stay.valid(s) || !Visits.valid(s) || !Flex.valid(s) || !Life.valid(s) || !Rivals.valid(s) || !Outings.valid(s)) return false
  if (s.returnLog!==undefined && (!s.returnLog || typeof s.returnLog.stop!=='string' ||
    ![s.returnLog.occ,s.returnLog.net,s.returnLog.profit,s.returnLog.count,s.returnLog.spend].every(Number.isFinite)))return false
  if (s.lastClock!==undefined && !Number.isSafeInteger(s.lastClock))return false
  if (s.away!==undefined && (!s.away || typeof s.away!=='object'||!Number.isSafeInteger(s.away.start)||s.away.day!==s.day))return false
  if (s.receipts !== undefined && (!Array.isArray(s.receipts) || !s.receipts.every(x=>typeof x==='string'))) return false
  if (s.contracts.length>100 || s.contracts.filter(c=>c?.mandate).length>1) return false
  const validArray = (arr, len, min, max) =>
    Array.isArray(arr) && arr.length === len && arr.every((n) => Number.isInteger(n) && n >= min && n <= max)
  if (
    !Object.keys(fresh()).every((k) =>
      Array.isArray(fresh()[k]) ? Array.isArray(s[k]) : typeof s[k] === typeof fresh()[k],
    )
  )
    return false
  if (
    !validArray(s.owned, s.owned.length, 0, 39) ||
    new Set(s.owned).size !== s.owned.length ||
    s.history.length > 365
  )
    return false
  if (
    !s.contracts.every(
      (c) =>
        c &&
        agencies.includes(c.agent) &&
        validArray([c.q, c.n, c.left, c.net], 4, 1, 1e8) &&
        validArray([c.advance], 1, 0, 1e8) &&
        c.advance <= c.net * c.q * c.n &&
        c.left <= c.n &&
        c.advance % c.n === 0 &&
        (c.mandate === undefined ? c.exclusive === undefined && c.n<=14 :
          c.mandate === true && c.start===undefined && c.n===28 &&
          [0,1].includes(c.exclusive) && (!c.exclusive || s.contracts.length===1) &&
          [6,10,16].includes(c.q) && c.amount===c.net*c.q*c.n &&
          [20,50,80].includes(c.deposit) && c.advance===Math.floor(c.net*c.q*c.deposit/100)*c.n),
    )
  )
    return false
  if (
    !s.history.every(
      (h) => h && [h.day, h.profit, h.occ, h.rating].every(Number.isFinite) && typeof h.review === 'string',
    )
  )
    return false
  if (
    !s.notes.every((r) => Array.isArray(r) && Number.isInteger(r[0]) && typeof r[1] === 'string') ||
    !s.ledger.every((r) => Array.isArray(r) && typeof r[0] === 'string' && Number.isFinite(r[1]))
  )
    return false
  if (
    !validArray([s.service, s.menu, s.decision], 3, 0, 2) ||
    ![0, 1].includes(s.pool) ||
    !Number.isInteger(s.goal) ||
    s.goal < 0 ||
    s.goal > 10000 ||
    s.term * 25000 !== s.debt
  )
    return false
  if (
    !s.level.every((v, i) => v <= amenities[i]?.[4]) ||
    !Object.keys(s.owners).every((i) => properties[i] && rivals[s.owners[i]] && !s.owned.includes(+i))
  )
    return false
  return (
    validPortfolio(s) &&
    s.v === 1 &&
    G.valid(s) &&
    N.valid(s) &&
    Reef.valid(s) &&
    Cove.valid(s) &&
    validSupper(s) &&
    validCity(s) &&
    validSea(s) &&
    validWork(s) &&
    S.valid(s) &&
    free(s, 28, s.day, true) >= 0 &&
    Number.isInteger(s.day) &&
    s.day >= 1 &&
    s.day < 1e6 &&
    Number.isFinite(s.cash) &&
    Number.isFinite(s.rating) &&
    Number.isFinite(s.minute) &&
    validArray(s.staff, 4, 1, 25) &&
    validArray(s.rates, 3, 1000, 42000) &&
    validArray(s.level, 7, 0, 4) &&
    Array.isArray(s.history) &&
    Array.isArray(s.ledger) &&
    Array.isArray(s.notes) &&
    Array.isArray(s.contracts) &&
    Array.isArray(s.owned) &&
    Object.keys(fresh()).every((k) => typeof s[k] === typeof fresh()[k])
  )
}

// Delegating time is an explicit transaction. No progress happens while the tab is closed.
export const gmFee = 6500
export function delegate(s, days, mode = 0) {
  if (![7, 30].includes(days) || s.over || s.day < 4 || s.cash < 100000) return null
  const before = s.cash,
    rating = s.rating,
    rows = [],
    first = s.day
  let maintenance = 0,
    bonus = 0
  for (let n = 0; n < days && !s.over && s.cash >= 100000; n++) {
    if (!s.decision) {
      const ev = eventFor(s.day)
      const value = (j) =>
        ev[j + 1] + ev[j + 2] * [145000, 35000, 370000][mode] + ev[j + 3] * (s.morale < 60 ? 2200 : 690)
      choose(s, value(2) > value(6) ? 1 : 2)
    }
    if (s.season?.autoGuest && !S.story(s).done) S.answer(s, mode === 1 ? 1 : 0)
    if (s.condition < 73 && !s.maintenance && !purchase(s, 'care')) maintenance++
    if (s.morale < 54 && !purchase(s, 'rest')) bonus++
    book(s, 'Genel müdür ücreti', -gmFee)
    rows.push(advance(s))
  }
  const res = {
    notices: rows.flatMap((x) => x.season.news),
    first,
    last: s.day - 1,
    count: rows.length,
    net: s.cash - before,
    rating,
    profit: sum(rows.map((x) => x.profit)),
    occ: sum(rows.map((x) => x.occ)) / rows.length,
    maintenance,
    bonus,
  }
  note(s, 'Genel müdür · ' + res.count + ' gün, net nakit değişimi ' + money(res.net))
  return res
}
export function standings(s) {
  const scores = rivals.map((name, i) => {
    const ids = Object.keys(s.owners)
      .filter((id) => s.owners[id] === i)
      .map(Number)
    if(s.groups?.[i].failed)return {name,rooms:0,count:0}
    return { name, rooms: 36 + i * 5 + sum(ids.map((id) => properties[id].rooms)), count: 1 + ids.length }
  })
  const custom = s.bays?.filter((v, i) => Cove.opened(s, i)) || []
  scores.push({
    name: 'Marea',
    rooms:
      capacity(s) +
      sum(s.owned.map((i) => properties[i].rooms)) +
      sum(custom.map((v) => Cove.design(v.live, 0).rooms)),
    count: s.owned.length + 1 + custom.length,
  })
  return scores.sort((a, b) => b.rooms - a.rooms)
}

// Each hotel hosts one event per venue and day. Cash is posted once when the player agrees.
export function reviewBonus(s, amount) {
  const id = current(s),
    b = id === -1 ? s : branchState(s, id)
  b.rating = clamp(b.rating + amount, 4, 10)
  if (id !== -1) {
    s.portfolio ??= {}
    s.portfolio[id] = b
  }
}
export function invitation(s, room) {
  const id = current(s),
    site = id < 0 ? s : branchState(s, id)
  const q = id < 0 ? quote(s) : branchQuote(s, id)
  const count = Math.min(
    room === 'spa' ? 8 : 12,
    Math.floor((id < 0 ? q.count : q.sold) * (0.24 + rand(s.day, id + 98) * 0.16)),
  )
  if (room === 'exclusive') {
    const rate = id < 0 ? q.adr : q.rate
    return {
      count: count ? 1 : 0,
      choices: [
        ['Ücretli yükseltme', round((rate * 0.68) / 50) * 50, 0.016],
        ['Balayı ikramı', -920, 0.1],
      ],
      done: site[room] === s.day,
    }
  }
  const spa = room === 'spa'
  const choices = spa
    ? [
        ['Özel hamam seansı', count * 950, 0.015],
        ['Misafirlere ikram et', -count * 180, 0.085],
      ]
    : [
        ['Çay ve kitap saati', count * 380, 0.03],
        ['Yerel yazar buluşması', -count * 145, 0.07],
      ]
  return { count, choices, done: site[room] === s.day }
}
export function host(s, room, index) {
  if (s.over || !['spa', 'salon', 'exclusive'].includes(room) || ![0, 1].includes(index)) return false
  const { count, choices, done } = invitation(s, room)
  const [name, cash, bonus] = choices[index]
  if (!count || done || (s.cash + cash < 0 && cash < 0)) return false
  reviewBonus(s, bonus)
  const id = current(s),
    site = id < 0 ? s : s.portfolio[id]
  site[room] = s.day
  const detail = (id < 0 ? 'Marea Bodrum' : properties[id].name) + ' · ' + name
  book(s, detail, cash)
  note(s, detail + ' · ' + count + ' kişi')
  return true
}
