// Every new career feature is optional on disk so a v1 save can join on its current morning.
import * as E from './engine.js'
const { round, floor, min, max } = Math
export const talents = [
  ['Sadakat kulübü', 'Her kademede komisyonsuz satış payı 4 puan artar.', 'Heart'],
  ['Satın alma', 'Her kademede oda ve servis gideri %4 azalır.', 'Receipt'],
  ['Otel akademisi', 'Her kademede günlük hizmet puanı 0,12 artar.', 'Users'],
  ['Bölge ofisi', 'Her kademede şubelerin sabit gideri %5 azalır.', 'Building2'],
]
export const level = (s, k) => s.season?.skills[k] || 0
export function start(s) {
  return (s.season ??= {
    origin: s.day,
    skills: [0, 0, 0, 0],
    stars: 0,
    league: 0,
    history: [],
    points: [0, 0, 0, 0, 0],
    plan: {},
    trust: [0, 0, 0, 0, 0, 0],
    wins: 0,
    loyal: 0,
    guest: [],
    results: [],
    bids: [],
    delivery: 0,
  })
}
export function learn(s, i) {
  const r = start(s)
  if (!talents[i] || r.skills[i] >= 3 || r.stars < 1 + r.skills[i]) return false
  r.stars -= 1 + r.skills[i]++
  return true
}
export const age = (s) => s.day - (s.season?.origin ?? s.day)
export const period = (s) => 1 + floor(age(s) / 28)
export const lap = (s) => 1 + (age(s) % 28)
export const leagues = ['Koy', 'Marina', 'Ege', 'Akdeniz', 'Dünya']
export const themes = ['Dolu odalar', 'Gelir ustalığı', 'Kusursuz hizmet', 'Büyük final']
export const weights = [
  [55, 25, 20],
  [20, 60, 20],
  [20, 20, 60],
  [33, 34, 33],
]
export const week = (s) => floor((lap(s) - 1) / 7)
export function score(s, q) {
  const v = [q.occ, E.clamp(q.revpar / (5900 * q.m.index), 0, 1), E.clamp((q.satisfaction - 6) / 4, 0, 1)]
  return round(E.sum(v.map((x, i) => x * weights[week(s)][i])))
}
export function board(s) {
  return (s.season?.points || [0, 0, 0, 0, 0])
    .map((points, i) => ({ i, points, name: i === 4 ? 'Marea' : E.rivals[i] }))
    .sort((a, b) => b.points - a.points || b.i - a.i)
}
export function settle(s, q) {
  const r = start(s),
    news = [],
    add = (t) => {
      E.note(s, t)
      news.push(t)
    }
  if (s.work?.due === s.day + 1) add(E.properties[s.work.id].name + ' yarın teslim edilebilir.')
  const pts = score(s, q)
  r.points[4] += pts
  for (let i = 0; i < 4; i++) {
    const ability = 66 + 3.8 * r.league + 2 * i + (i === week(s) ? 6 : 0)
    const rooms = Object.values(s.owners).filter((v) => v === i).length
    r.points[i] += min(100, round(ability + min(3, rooms / 3) + 16 * (E.rand(s.day, i + 830) - 0.5)))
  }
  delete r.plan[s.day]
  for (const c of s.contracts) {
    if (c.left !== 1 || c.start > s.day) continue
    const k = E.agencies.indexOf(c.agent)
    if (c.start) {
      const good = q.satisfaction >= c.minRating
      r.trust[k] = E.clamp(r.trust[k] + (good ? 2 : -2), 0, 10)
      if (good) {
        r.delivery++
        r.stars++
      } else E.book(s, c.agent + ' · kalite kesintisi', -round(c.amount * 0.12))
      add(
        c.agent +
          ' · ' +
          (good
            ? 'Grup sözünü tuttun. +1 yıldız'
            : 'Hizmet hedefi kaçtı. Kesinti ' + E.money(round(c.amount * 0.12))),
      )
    } else r.trust[k] = min(10, r.trust[k] + 1)
  }
  const h = story(s)
  if (h.stage === 2) {
    const total = affinity(s),
      ok = total >= 5
    if (ok) {
      r.stars++
      r.loyal++
      E.book(s, h.name + ' · etkinlik primi', 42000)
    }
    if (r.guest.some((v) => v >= 0)) {
      s.rating = E.clamp(s.rating + (ok ? 0.12 : -0.06), 4, 10)
      add(
        h.name + ' · ' + (ok ? h.end + ' +42.000 ₺ ve 1 yıldız.' : '“Belki bir dahaki sefere.” Puan −0,06.'),
      )
      r.results.unshift({ id: h.id, day: s.day, total })
      r.results.length = min(16, r.results.length)
    }
    r.guest = []
  } else if (r.guest.length <= h.stage) r.guest.push(-1)
  licensing(s, add)
  if (lap(s) === 28) {
    const rank = board(s).findIndex((v) => v.i === 4) + 1,
      reward = [250000, 130000, 65000, 0, 0][rank - 1] * (1 + r.league)
    const stars = [4, 3, 2, 1, 1][rank - 1]
    if (reward) E.book(s, 'Kıyı Ligi ödülü', reward)
    r.stars += stars
    r.history.unshift({ season: period(s), league: r.league, points: r.points[4], rank, reward })
    r.history.length = min(24, r.history.length)
    r.league = E.clamp(r.league + (rank <= 2 ? 1 : rank === 5 ? -1 : 0), 0, 4)
    add(
      'Kıyı Ligi · ' +
        rank +
        '. sıra, ' +
        stars +
        ' yıldız ve ' +
        E.money(reward) +
        '. Yeni lig · ' +
        leagues[r.league],
    )
    r.points.fill(0)
  }
  for (const id of [...s.owned]) {
    const b = s.portfolio[id]
    if (b.until === s.day) {
      s.owned.splice(s.owned.indexOf(id), 1)
      delete s.portfolio[id]
      if (s.selected === id) s.selected = -1
      add(E.properties[id].name + ' · kira bitti, otel sahibine döndü.')
    }
  }
  return { pts, news }
}
export const owned = (s) => s.owned.filter((id) => !s.portfolio?.[id]?.until)
export function leaseTerms(id) {
  const p = E.properties[id]
  const entry = round(p.price * 0.075),
    rent = round(p.price * 0.005)
  return { entry, rent, buyout: p.price - entry }
}
export function lease(s, id) {
  if (s.work?.id === id || s.over || !E.properties[id] || s.owned.includes(id) || s.owners[id] != null)
    return false
  const { entry } = leaseTerms(id)
  if (s.cash < entry) return false
  s.portfolio ??= {}
  s.portfolio[id] = { ...E.branchState(s, id), open: s.day, paid: entry, until: s.day + 27 }
  s.owned.push(id)
  s.selected = id
  E.book(s, E.properties[id].name + ' · kira girişi', -entry)
  E.note(s, E.properties[id].name + ' 28 gece kiralandı.')
  return true
}
export function convert(s, id) {
  if (!s.portfolio?.[id]?.until || s.over) return false
  const { buyout } = leaseTerms(id)
  if (s.cash < buyout) return false
  E.book(s, E.properties[id].name + ' · tapu', -buyout)
  s.portfolio[id].paid += buyout
  delete s.portfolio[id].until
  E.note(s, E.properties[id].name + ' artık senin.')
  return true
}
// One sealed tender per four mornings. The rival price is fixed for the entire window.
const groups = [
  ['Yelken takımı', 8, 4, 4, 8.1],
  ['Berlin kültür turu', 11, 5, 6, 8.5],
  ['Tasarım bienali', 6, 3, 5, 9],
  ['İskandinav yürüyüş grubu', 13, 6, 7, 8.3],
  ['İskele düğünü', 9, 3, 4, 9.2],
  ['Tıp kongresi', 12, 4, 6, 8.7],
  ['Gastronomi rotası', 7, 5, 5, 8.6],
  ['Kış kampı', 15, 7, 7, 8],
]
export function tender(s, delta = 0, advance = 30) {
  const key = floor(age(s) / 4),
    open = s.day - (age(s) % 4),
    k = key % 6
  const [title, q, n, lead, minRating] = groups[key % groups.length],
    start = open + lead
  const trust = s.season?.trust[k] || 0
  const rival = (key + 2) % 4
  const anchor =
    round(
      (((E.sum(Array.from({ length: n }, (_, i) => E.market(s, start + i).index)) * 4600) / n) * 0.86) / 50,
    ) * 50
  const competitor = round((anchor * (0.91 + E.rand(open, 990) * 0.18)) / 50) * 50
  const net = round((anchor * (1 + delta / 100)) / 50) * 50
  const limit = competitor * (1 + (s.rating - 8.5) * 0.04 + 0.012 * trust - (advance - 30) * 0.0016)
  const amount = q * n * net
  return {
    key,
    title,
    q,
    n,
    start,
    agent: E.agencies[k],
    k,
    trust,
    minRating,
    anchor,
    rival,
    competitor,
    net,
    amount,
    advance: floor((net * q * advance) / 100) * n,
    won: net <= limit,
    days: 4 - (age(s) % 4),
    available: E.free(s, n, start),
    result: s.season?.bids.find((b) => b.key === key),
  }
}
export function bid(s, delta, advance) {
  if (s.over || ![-15, -10, -5, 0, 5, 10, 15].includes(delta) || ![0, 30, 60].includes(advance)) return false
  const t = tender(s, delta, advance)
  if (t.result || t.available < t.q) return false
  const r = start(s)
  const {
    key,
    net,
    competitor,
    won,
    rival,
    agent,
    n,
    q,
    amount,
    advance: av,
    start: day,
    minRating,
    title,
  } = t
  r.bids.unshift({ key, net, competitor, won, rival, title, day: s.day })
  r.bids.length = min(16, r.bids.length)
  if (won) {
    r.wins++
    s.signed++
    s.contracts.push({ agent, q, n, net, advance: av, amount, left: n, start: day, minRating })
    if (av) E.book(s, title + ' · ön ödeme', av)
  }
  E.note(s, title + ' ihalesini ' + (won ? 'Marea' : E.rivals[rival]) + ' kazandı.')
  return true
}
export function schedule(s, d, n) {
  if (
    s.over ||
    !Number.isInteger(d) ||
    d < s.day ||
    d >= s.day + 14 ||
    ![-20, -10, 0, 10, 20, 30].includes(n)
  )
    return false
  const r = start(s)
  if (n === 0) delete r.plan[d]
  else r.plan[d] = n
  return true
}
export const shift = (s, d) => s.season?.plan[d] || 0
export const price = (s, d, rates) => rates.map((x) => round((x * (100 + shift(s, d))) / 100))
// Each guest has a different priority. A visit on site earns an additional point.
// The first answer selects the follow-up scene. The third day reflects the relationship.
export const guests = [
  [
    'Defne & Can',
    'Kayıp kaset',
    '“Gelecek yıl aynı masada buluşalım.”',
    [
      1,
      'Babamla çekilmiş son tatil videomuz bu kasette. Düğün provasında oynatabilir miyiz?',
      'Eski kamerayı tamire yolla',
      -6800,
      2,
      'Fotoğraflarla slayt hazırla',
      -900,
      1,
    ],
    [
      8,
      'Tamirci görüntüyü kurtardı ama ses bozuk. Babamın sesini duymayı çok isterdim.',
      'Fotoğraflardan birinde babam ud çalıyor. Bir müzisyen bulabilir miyiz?',
      'Ses stüdyosunu ara',
      -8900,
      2,
      'Oteldeki piyanisti çağır',
      -2100,
      1,
    ],
    [
      5,
      'İskeledeki son dansı yalnız yapabilir miyiz?',
      'İskeleye iki sandalye koy',
      -700,
      2,
      'Düğün çekimini markaya sat',
      18500,
      -1,
    ],
  ],
  [
    'Cem Arda',
    'Rüzgârı beklerken',
    '“Ekibin gelecek kampını buraya taşıyorum.”',
    [
      5,
      'Yarışa üç gün kaldı. Yedek yelken gümrükte. Bize kimin yardım edebileceğini biliyor musun?',
      'Marinadan yelken kirala',
      -9600,
      2,
      'Deniz kulübüne mesaj bırak',
      0,
      1,
    ],
    [
      3,
      'Yelken hazır. Yarın ilk ışıkta denize çıkacağız, şef o saatte burada olur mu?',
      'Kulüp bir tekne bulmuş ama kaptan sabah altıda kalkıyor. Kahvaltı ne olacak?',
      'Sandviçleri gece hazırla',
      -1800,
      2,
      'Büfeyi açmak için mesai yaz',
      -6200,
      1,
    ],
    [
      7,
      'Dümeni tutan arkadaşımızın omzu yoruldu. Bugün bir saat boşluğunuz var mı?',
      'Masajı ikram et',
      -2600,
      2,
      'Ekibe paket sat',
      8500,
      0,
    ],
  ],
  [
    'Selin Koral',
    'Mavi saat',
    '“Kapağa sizin oteli koyuyoruz.”',
    [
      12,
      'Derginin son sayısına gün doğumunu çekiyorum. Balkondaki mobilyaları kaldırabilir miyiz?',
      'Dekor ekibi çağır',
      -4200,
      2,
      'Diğer balkonu göster',
      0,
      1,
    ],
    [
      4,
      'Açı güzel ama camda beyaz nevresim yansıyor.',
      'Diğer balkon yan cephede. Odanın içinden deneyebilir miyiz?',
      'Koyu fon kur',
      -2400,
      2,
      'Düzenleme hizmeti sat',
      6300,
      0,
    ],
    [
      2,
      'Son karede suyun hiç kıpırdamaması gerek. Havuzun açılışını bekleyeyim mi?',
      'Şafakta kapıyı aç',
      -1100,
      2,
      'Havuzu öğlene kadar kirala',
      19000,
      1,
    ],
  ],
  [
    'Ege Aksoy',
    'Kırk yıllık tarif',
    '“Şefinizle ortak bir menü çıkarıyoruz.”',
    [
      3,
      'Anneannem bu koyda kabak çiçeği toplardı. O tadı arıyorum.',
      'Sabah pazarına araç yolla',
      -3100,
      2,
      'Tadım menüsünü öner',
      5400,
      0,
    ],
    [
      8,
      'Pazarcı aile tarifinin eski bir dergide olduğunu söyledi.',
      'Menüdeki dolma çok farklı. Eski bir tarif kitabı var mı?',
      'Yerel arşivleri tara',
      -4300,
      2,
      'Şefin defterini getir',
      0,
      1,
    ],
    [
      3,
      'Bunu herkes tatsın istiyorum. Bu akşam bir masa kurabilir miyiz?',
      'Komşuları davet et',
      -7600,
      2,
      'Biletli atölye aç',
      12000,
      1,
    ],
  ],
  [
    'Duru Tan',
    'Sessiz kat',
    '“Romanın son satırında bu koy var.”',
    [
      8,
      'Editöre üç gün sonra teslimim var. Sadece sessiz bir masa istiyorum.',
      'Salonda köşe ayır',
      -800,
      2,
      'Özel ofis kirala',
      3800,
      1,
    ],
    [
      11,
      'Salondaki masada bitirdim. Yazıcı mürekkebi bitti.',
      'Ofisin interneti kesildi. Metni kâğıda basabilir miyiz?',
      'Kırtasiyeye kurye gönder',
      -1900,
      2,
      'Yarın sabaha sıra ver',
      0,
      0,
    ],
    [
      12,
      'Final konusunda kararsızım. İlk okurum olur musun?',
      'Vardiya sonrası oku',
      -3000,
      2,
      'Editörle görüşme sat',
      9800,
      0,
    ],
  ],
  [
    'Nil & Ada',
    'İlk kulaç',
    '“Yazları artık buradayız.”',
    [
      2,
      'Kızım suya alışmaya çalışıyor. Kalabalıkta çok çekiniyor.',
      'Havuz açılmadan ders ayarla',
      -3200,
      2,
      'Grup kursu öner',
      2600,
      0,
    ],
    [
      5,
      'Artık denizi de görmek istiyor. Koyda balık var mı?',
      'Kalabalığı sevmedi. İskeleden denizi seyredebilir miyiz?',
      'Cam tabanlı tekne ayarla',
      -8200,
      2,
      'Dürbün getir',
      -400,
      1,
    ],
    [
      4,
      'Bugünü unutmamak için odada küçük bir sürpriz hazırlayabilir miyiz?',
      'İlk kulaç madalyası yaptır',
      -1200,
      2,
      'Hatıra albümü sat',
      4100,
      1,
    ],
  ],
  [
    'Mert Ekin',
    'Son vapur',
    '“Turnenin kapanış konseri sizin.”',
    [
      1,
      'Çellom vapurda kalmış. Yarın özel bir prova yapmam gerekiyor.',
      'Kaptana ulaş',
      -500,
      2,
      'Kiralık enstrüman öner',
      5100,
      0,
    ],
    [
      13,
      'Kaptan buldu. Çello bu gece limana inecek.',
      'Kiralık çello yarın gelecek, hiç zamanım kalmayacak.',
      'Özel prova salonu aç',
      -3900,
      2,
      'Salona sabah rezervasyonu yap',
      0,
      1,
    ],
    [
      5,
      'Kaptana teşekkür etmek için iskelede çalmak istiyorum.',
      'Küçük bir dinleti kur',
      -5600,
      2,
      'Sponsorlu sahne teklif et',
      17400,
      0,
    ],
  ],
  [
    'Lara Deniz',
    'Mercan defteri',
    '“Kıyı izleme istasyonumuz burada olacak.”',
    [
      5,
      'Koydaki deniz çayırlarını haritalıyorum. Kıyıya zarar vermeden nasıl açılırız?',
      'Kano ver',
      -700,
      2,
      'Büyük tekne kirala',
      8700,
      0,
    ],
    [
      9,
      'Kürek çekmek beni yordu. Biraz dinlenebilir miyim?',
      'Dalgalar yüzünden çalışamadım. Sessiz bir yer var mı?',
      'Sessiz seans ayır',
      -2400,
      2,
      'Bekleme salonunu göster',
      0,
      1,
    ],
    [
      8,
      'Yerel çocuklara su altı fotoğraflarımla bir sunum yapmak istiyorum.',
      'Mahalle okuluna servis gönder',
      -7200,
      2,
      'Ücretli sergi aç',
      11400,
      1,
    ],
  ],
]
export function story(s) {
  const id = floor(age(s) / 3) % guests.length,
    stage = age(s) % 3
  const [name, title, end, ...acts] = guests[id],
    progress = s.season?.guest || []
  let [spot, text, ...choices] = acts[stage]
  if (stage === 1) {
    const alt = choices.shift()
    text = progress[0] >= 0 && progress[0] % 2 === 0 ? text : alt
  }
  return {
    id,
    name,
    title,
    end,
    stage,
    spot,
    text,
    done: progress.length > stage,
    choices: [choices.slice(0, 3), choices.slice(3)],
  }
}
export function affinity(s) {
  return E.sum(
    (s.season?.guest || []).map((v, i) =>
      v < 0 ? 0 : guests[story(s).id][3 + i].at(v % 2 ? -1 : -4) + (v >= 2 ? 1 : 0),
    ),
  )
}
export function answer(s, i, location = -1) {
  const h = story(s)
  if (s.over || h.done || ![0, 1].includes(i)) return false
  const [label, value] = h.choices[i]
  if (value < 0 && s.cash + value < 0) return false
  start(s).guest.push(i + (location === h.spot && E.current(s) === -1 ? 2 : 0))
  E.book(s, h.name + ' · ' + label, value)
  E.note(s, h.title + ' · ' + label)
  return true
}
export function valid(s) {
  const r = s.season
  const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
  const list = (v, n, f) => Array.isArray(v) && v.length <= n && v.every(f)
  const vector = (v, n, a, b) => list(v, n, (x) => int(x, a, b)) && v.length === n
  if (
    !s.owned.every((id) => {
      const b = s.portfolio?.[id]
      return b?.until === undefined || (int(b.until, s.day, s.day + 27) && b.until === b.open + 27)
    })
  )
    return false
  if (
    !s.contracts.every(
      (c) =>
        c.start === undefined ||
        (int(c.start, 1, s.day + 7) &&
          int(c.amount, 1, 1e9) &&
          c.amount === c.q * c.net * c.n &&
          int(c.n, 1, 7) &&
          c.left === c.n - max(0, s.day - c.start) &&
          c.minRating >= 8 &&
          c.minRating <= 10 &&
          Number.isFinite(c.minRating)),
    )
  )
    return false
  if (r === undefined) return true
  if (
    r?.licenses !== undefined &&
    (!r.licenses ||
      typeof r.licenses !== 'object' ||
      Array.isArray(r.licenses) ||
      !Object.entries(r.licenses).every(
        ([k, v]) =>
          ['0', '1', '2'].includes(k) &&
          v &&
          int(v.begin, max(1, s.day - 27), s.day) &&
          int(v.ok, 0, (s.day - v.begin) % 7),
      ))
  )
    return false
  return (
    !!r &&
    int(r.origin, 1, s.day) &&
    vector(r.skills, 4, 0, 3) &&
    vector(r.trust, 6, 0, 10) &&
    vector(r.points, 5, 0, 2800) &&
    int(r.league, 0, 4) &&
    [r.stars, r.wins, r.delivery, r.loyal].every((n) => int(n, 0, 1e7)) &&
    list(r.guest, 3, (v) => int(v, -1, 3)) &&
    [age(s) % 3, (age(s) % 3) + 1].includes(r.guest.length) &&
    r.plan &&
    typeof r.plan === 'object' &&
    !Array.isArray(r.plan) &&
    Object.entries(r.plan).every(
      ([d, v]) => int(+d, s.day, s.day + 13) && [-20, -10, 10, 20, 30].includes(v),
    ) &&
    list(
      r.history,
      24,
      (v) =>
        v &&
        int(v.league, 0, 4) &&
        int(v.rank, 1, 5) &&
        [v.season, v.points, v.reward].every(Number.isFinite),
    ) &&
    list(
      r.bids,
      16,
      (b) =>
        b &&
        Number.isInteger(b.key) &&
        int(b.rival, 0, 3) &&
        typeof b.title === 'string' &&
        [b.net, b.competitor, b.day].every(Number.isFinite) &&
        typeof b.won === 'boolean',
    ) &&
    list(
      r.results,
      16,
      (v) => v && int(v.id, 0, guests.length - 1) && int(v.day, 1, s.day) && int(v.total, -3, 9),
    )
  )
}

// Franchise hotels are third-party businesses. Only management fees enter group cash.
export const flags = [
  ['Sakız', 'Limandaki han', 'Klasik', 2, 8.5, 0, 320000, 26000],
  ['Kotor', 'Körfez oteli', 'Koleksiyon', 4, 8.9, 1, 740000, 59000],
  ['Taormina', 'Kayalık saray', 'İmza', 7, 9.2, 2, 1360000, 114000],
]
export function reputation(s) {
  const sites = owned(s)
  return (s.rating + E.sum(sites.map((i) => E.branchState(s, i).rating))) / (sites.length + 1)
}
export function eligible(s, i) {
  const f = flags[i]
  return !!f && owned(s).length >= f[3] && reputation(s) >= f[4] && (s.season?.league || 0) >= f[5]
}
export function license(s, i) {
  if (s.over || !eligible(s, i) || s.season?.licenses?.[i] || s.cash < flags[i][6]) return false
  const r = start(s)
  r.licenses ??= {}
  r.licenses[i] = { begin: s.day, ok: 0 }
  E.book(s, flags[i][0] + ' · marka kurulumu', -flags[i][6])
  E.note(s, flags[i][0] + ' ile 28 günlük isim hakkı sözleşmesi.')
  return true
}
export function licensing(s, add) {
  const r = start(s)
  for (const k of Object.keys(r.licenses || {})) {
    const f = flags[k],
      contract = r.licenses[k]
    const elapsed = s.day - contract.begin + 1
    if (reputation(s) >= f[4]) contract.ok++
    if (elapsed % 7 === 0) {
      const pass = contract.ok >= 5
      const amount = pass ? 7 * f[7] : 0
      if (pass) E.book(s, f[0] + ' · isim hakkı', amount)
      else s.rating = E.clamp(s.rating - 0.12, 4, 10)
      add(
        f[0] +
          ' denetimi · ' +
          contract.ok +
          '/7 gün. ' +
          (pass ? 'İsim hakkı +' + E.money(amount) : 'Ödeme yok, ana otel puanı −0,12.') +
          (elapsed === 28 ? ' Sözleşme bitti.' : ''),
      )
      contract.ok = 0
      if (elapsed === 28) delete r.licenses[k]
    }
  }
}
