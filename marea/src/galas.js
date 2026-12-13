// Event contracts have their own ledger entries, separate from room revenue.
export const program = [
  {
    name: 'İskelede düğün',
    client: 'Deniz & Efe',
    count: 84,
    base: 144000,
    icon: 'Heart',
    wishes:
      '“Sofrada Ege mezeleri olsun. İlk dansımızı akustik bir şarkıyla, beyaz çiçeklerin altında yapmak istiyoruz.”',
    match: [0, 1, 1],
    cargo: 'Gelin çiçekleri',
    route: 1,
    boat: 'Gün batımı çekimi',
    issue:
      'Gelin, anneannesinin vapurda kaldığını öğrendi. İlk dansa ancak yirmi dakika sonra yetişebilecek.',
    options: ['Dansı ertele, ikramı uzat', 'Canlı bağlantı kur', 'Programa devam et'],
    best: 0,
    cues: ['İskele ışıkları', 'İlk dans', 'Çiçek yağmuru'],
    praise: 'Anneannem de oradaydı. Şarkımızı birlikte söyledik. O anı hiç unutmayacağız.',
    badge: 'Beyaz gül',
    perk: 'Yeni davetlerde çiçek ve dekor maliyeti %20 düşer.',
  },
  {
    name: 'Yelken kupası',
    client: 'Kıyı Yelken Kulübü',
    count: 108,
    base: 168000,
    icon: 'Sailboat',
    wishes:
      '“Ekip tekneden aç inecek. Deniz ürünleri, kulüp mavisi ve kürsüdeki konuşmaları bastırmayacak bir müzik seçelim.”',
    match: [1, 0, 0],
    cargo: 'Kupa ve flamalar',
    route: 0,
    boat: 'Parkur kontrolü',
    issue: 'Dereceler açıklandı ama tabela son iki tekneyi ters gösteriyor. Kaptanlar doğru listeyi getirdi.',
    options: ['Yeni tabela bastır', 'Sonuçları kaptanlarla birlikte oku', 'Tabelayı olduğu gibi bırak'],
    best: 1,
    cues: ['Filo selamı', 'Kupa töreni', 'Takım fotoğrafı'],
    praise: 'Kupa doğru ellere gitti. Son tekneden inenlere bile sıcak tabak çıkardınız.',
    badge: 'Gümüş yelken',
    perk: 'Davetlerde dışarıdan tekne kiralama bedeli yarıya iner.',
  },
  {
    name: 'Zeytin sofrası',
    client: 'Bodrum Mutfak Birliği',
    count: 64,
    base: 156000,
    icon: 'Utensils',
    wishes:
      '“Şefin tadım menüsünü istiyoruz. Sofrada amber ışık, arkada da kayıtlı hafif müzik olsun. Geceyi üreticiler anlatsın.”',
    match: [2, 0, 2],
    cargo: 'Erken hasat zeytinyağı',
    route: 0,
    boat: 'Köy iskelesinden teslimat',
    issue:
      'Şefin sahneye çıkmasına beş dakika var. Üreticiler, menüde kendi isimlerini göremediklerini söyledi.',
    options: ['Herkese özel menü bastır', 'Şefin sunumuna isimleri ekle', 'Sözü üreticilere ver'],
    best: 2,
    cues: ['Sofrayı aydınlat', 'Şefin sunumu', 'Son tabak'],
    praise: 'Zeytinin yetiştiği bahçeyi anlattığımızda bütün masalar sustu. Gecenin yıldızı üreticilerdi.',
    badge: 'Altın zeytin',
    perk: 'Sonraki davetlerin yemek maliyeti %15 düşer.',
  },
  {
    name: 'Gece cazı',
    client: 'Kale Caz Festivali',
    count: 126,
    base: 204000,
    icon: 'Music',
    wishes:
      '“Canlı caz üçlüsü, paylaşmalık mezeler ve sıcak amber ışık. Kapanışta genç müzisyenler de sahnede olsun.”',
    match: [0, 2, 2],
    cargo: 'Sahne ekipmanı',
    route: 1,
    boat: 'Sanatçı transferi',
    issue: 'Saksafoncu son parçada gençlere yer açmak istiyor. İskelede tek mikrofon kaldı.',
    options: ['İkinci ses sistemi kur', 'Akustik düet yap', 'Gençlerin bölümünü çıkar'],
    best: 1,
    cues: ['Sahne ışıkları', 'Saksafon solosu', 'Bis'],
    praise: 'Gençlerin solosu koyun öbür ucundan bile duyuldu. Seneye de buradayız.',
    badge: 'Mavi nota',
    perk: 'Sonraki davetlerde müzik bütçesi %20 azalır.',
  },
]
export const groups = ['Menü', 'Müzik', 'Dekor']
export const sets = [
  [
    ['Ege mezeleri', 290],
    ['Deniz ürünleri', 430],
    ['Şefin tadımı', 550],
  ],
  [
    ['Hafif müzik', 6000],
    ['Akustik ikili', 16000],
    ['Caz üçlüsü', 24000],
  ],
  [
    ['Deniz mavisi', 8000],
    ['Beyaz çiçekler', 17000],
    ['Amber ışık', 14000],
  ],
]
const whole = (x, min, max) => Number.isSafeInteger(x) && x >= min && x <= max
const triple = (a) => Array.isArray(a) && a.length === 3 && a.every((n) => whole(n, 0, 2))
export function record(s) {
  return s.gala || { count: 0, net: 0, medals: 0, next: 1, history: [] }
}
export const client = (s) => program[record(s).count % 4]
export const pending = (s) => s.gala?.booking
export const open = (s) => !s.over && !pending(s) && s.day >= record(s).next
export const prices = (s) => {
  const b = client(s).base + Math.min(40000, Math.floor(record(s).count / 4) * 8000)
  return [b, b + 24000, b + 52000]
}
export function chance(s, n) {
  if (n === 0) return 100
  const badges = record(s).medals.toString(2).split('1').length - 1
  return Math.max(10, Math.min(95, Math.round((n === 1 ? 72 : 32) + badges * 5 + (s.rating - 8.6) * 14)))
}
export function bid(s, n, E) {
  if (!open(s) || !whole(n, 0, 2)) return false
  const g = record(s)
  if (g.counter && n !== 0) return false
  s.gala = g
  if (E.rand(g.count + 1, 4321 + n) * 100 >= chance(s, n)) {
    g.counter = true
    return false
  }
  delete g.counter
  const price = prices(s)[n]
  g.booking = { start: s.day, price, plan: [0, 0, 0], city: false, sea: false, choice: -1, hits: 0, step: 0 }
  E.book(s, client(s).name + ' · %25 avans', price / 4)
  E.note(s, client(s).client + ' imzaladı. Son gece ' + E.calendar(s.day + 2) + '.')
  return true
}
export function supply(s, key, id) {
  const b = pending(s)
  if (!b || b.choice >= 0 || s.over || !['city', 'sea'].includes(key) || b[key]) return false
  if (id !== (key === 'city' ? 8 : client(s).route)) return false
  b[key] = true
  return true
}
export function plan(s, k, n) {
  const b = pending(s)
  if (!b || b.choice !== -1 || !whole(k, 0, 2) || !whole(n, 0, 2) || s.over) return false
  b.plan[k] = n
  return true
}
export const issueCosts = [14000, 6000, 0]
export function costs(s, E) {
  const b = pending(s),
    c = client(s),
    g = record(s)
  const items = b.plan.map((n, i) =>
    Math.round(sets[i][n][1] * (i ? 1 : c.count) * (g.medals & [4, 8, 1][i] ? [0.85, 0.8, 0.8][i] : 1)),
  )
  const labor = 14000 + Math.max(0, Math.ceil(c.count / 25) - s.staff[2]) * 3200
  const rain = E.market(s).rain ? 12500 : 0
  const city = b.city ? 0 : 16500,
    sea = b.sea ? 0 : g.medals & 2 ? 12000 : 24000
  const issue = issueCosts[b.choice] || 0
  const total = items.reduce((a, v) => a + v, 0) + labor + city + sea + rain + issue
  return { items, labor, city, sea, issue, rain, total }
}
export function choose(s, n) {
  const b = pending(s)
  if (!b || b.choice !== -1 || !whole(n, 0, 2) || s.over) return false
  b.choice = n
  return true
}
export function cue(s, step, success) {
  const b = pending(s)
  if (!b || b.choice < 0 || b.step !== step || step >= 3 || s.over) return false
  b.step++
  if (success) b.hits++
  return true
}
export function outcome(s, E) {
  const b = pending(s),
    g = record(s),
    c = client(s),
    cost = costs(s, E)
  const match = c.match.filter((v, i) => v === b.plan[i]).length
  const score = Math.min(
    100,
    32 +
      match * 10 +
      Number(b.city) * 6 +
      Number(b.sea) * 6 +
      (b.choice === c.best ? 14 : b.choice === 2 ? 0 : 6) +
      4 * b.hits,
  )
  const stars = score >= 90 ? 5 : score >= 76 ? 4 : score >= 62 ? 3 : score >= 48 ? 2 : 1
  const extra = [0, -31000, -15000, 0, 9000, 23000][stars]
  const net = b.price + extra - cost.total
  const medal = stars === 5 ? 1 << g.count % 4 : 0
  return {
    plan: [...b.plan],
    id: g.count % 4,
    day: s.day,
    score,
    stars,
    extra,
    net,
    cost: cost.total,
    price: b.price,
    hits: b.hits,
    choice: b.choice,
    match,
    city: b.city,
    sea: b.sea,
    award: medal && !(g.medals & medal) ? medal : 0,
  }
}
export function closingFlow(s, E) {
  const b = pending(s)
  if (!b || s.day < b.start + 2) return 0
  const copy = { ...s, gala: { ...s.gala, booking: { ...b, choice: b.choice < 0 ? 1 : b.choice } } }
  return outcome(copy, E).net - b.price / 4
}
export function settle(s, E, auto = false) {
  const b = pending(s),
    g = record(s)
  if (!b || s.over) return
  if (auto) {
    if (s.day < b.start + 2) return
    if (b.choice < 0) b.choice = 1
  } else if (b.step !== 3) return
  const result = outcome(s, E)
  const c = client(s)
  result.auto = auto
  E.book(s, c.name + ' · avans sonrası net', result.net - b.price / 4)
  s.rating = E.clamp(s.rating + [0, -0.14, -0.065, 0, 0.05, 0.12][result.stars], 4, 10)
  g.medals |= result.award
  g.net += result.net
  g.count++
  g.history.unshift(result)
  g.history.length = Math.min(12, g.history.length)
  g.next = b.start + 3
  delete g.booking
  E.note(s, c.name + ' · ' + result.stars + '/5 · ' + E.money(result.net) + (auto ? ' · Ekip yönetti.' : ''))
  return result
}
export function valid(s) {
  const g = s.gala
  if (g === undefined) return true
  const num = (x, n) => whole(x, 0, n),
    bool = (x) => typeof x === 'boolean'
  if (
    !g ||
    !num(g.count, s.day) ||
    (!g.count && g.next !== 1) ||
    !num(g.medals, 15) ||
    !whole(g.next, 1, s.day + 3) ||
    !whole(g.net, -1e12, 1e12) ||
    !Array.isArray(g.history) ||
    g.history.length !== Math.min(g.count, 12) ||
    (g.counter !== undefined && !bool(g.counter))
  )
    return false
  if (
    !g.history.every(
      (r) =>
        r &&
        triple(r.plan) &&
        num(r.id, 3) &&
        num(r.day, s.day) &&
        num(r.score, 100) &&
        whole(r.stars, 1, 5) &&
        whole(r.net, -1e6, 1e6) &&
        whole(r.extra, -50000, 50000) &&
        num(r.price, 400000) &&
        num(r.cost, 500000) &&
        num(r.hits, 3) &&
        num(r.match, 3) &&
        num(r.choice, 2) &&
        num(r.award, 8) &&
        [r.city, r.sea, r.auto].every(bool),
    )
  )
    return false
  const b = g.booking
  return (
    b === undefined ||
    (!!b &&
      !g.counter &&
      whole(b.start, Math.max(1, s.day - 2), s.day) &&
      prices(s).includes(b.price) &&
      triple(b.plan) &&
      bool(b.city) &&
      bool(b.sea) &&
      whole(b.choice, -1, 2) &&
      num(b.step, 2) &&
      num(b.hits, b.step) &&
      (b.choice >= 0 || !b.step))
  )
}
